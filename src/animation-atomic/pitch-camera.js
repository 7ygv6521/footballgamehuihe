import {gridPenaltyBox,gridGoalArea,penaltySpot} from '../game/pitch-zones.js';

// The game projects 105×68 world coordinates from W=1920, P_TOP=300,
// P_BOT=860. This is the same projection fitted into the review canvas.
export const CAMERA_SCALE=580/(2*(560+260)*.82);
export const PITCH_TOP=48;
export const PITCH_BOTTOM=PITCH_TOP+560*CAMERA_SCALE;
export function project(x,y){
 const t=y/68,half=(560+t*260)*.82;
 return {x:320+(x/105-.5)*2*half*CAMERA_SCALE,y:PITCH_TOP+t*(PITCH_BOTTOM-PITCH_TOP),s:.75+t*.35};
}

function poly(ctx,points,close=true){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));if(close)ctx.closePath();ctx.stroke();}
function box(ctx,region){poly(ctx,[project(region.xMin,region.yMin),project(region.xMax,region.yMin),project(region.xMax,region.yMax),project(region.xMin,region.yMax)]);}
function goal(ctx,x){const a=project(x,30.34),b=project(x,37.66),height=2.44*22*CAMERA_SCALE;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(a.x,a.y-height*a.s);ctx.lineTo(b.x,b.y-height*b.s);ctx.lineTo(b.x,b.y);ctx.stroke();}

export function drawProjectedPitch(ctx){
 const background=ctx.createLinearGradient(0,0,0,340);background.addColorStop(0,'#0b1a31');background.addColorStop(.55,'#0c2b31');background.addColorStop(1,'#062227');ctx.fillStyle=background;ctx.fillRect(0,0,640,340);
 for(let i=0;i<12;i++){const x0=105*i/12,x1=105*(i+1)/12,points=[project(x0,0),project(x1,0),project(x1,68),project(x0,68)];ctx.fillStyle=i%2?'#2f7d32':'#378c3a';ctx.beginPath();points.forEach((p,j)=>j?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fill();}
 ctx.strokeStyle='rgba(255,255,255,.84)';ctx.lineWidth=1.3;
 poly(ctx,[project(0,0),project(105,0),project(105,68),project(0,68)]);
 poly(ctx,[project(52.5,0),project(52.5,68)],false);
 for(const side of [0,1]){box(ctx,gridPenaltyBox(side));box(ctx,gridGoalArea(side));const spot=penaltySpot(side),p=project(spot.x,spot.y);ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(p.x,p.y,1.4*p.s,1*p.s,0,0,Math.PI*2);ctx.fill();}
 const circle=[];for(let i=0;i<=36;i++){const a=i/36*Math.PI*2;circle.push(project(52.5+Math.cos(a)*9.15,34+Math.sin(a)*9.15));}poly(ctx,circle);
 ctx.strokeStyle='rgba(239,248,255,.23)';ctx.lineWidth=.65;
 for(let col=1;col<19;col++)poly(ctx,[project(col*105/19,0),project(col*105/19,68)],false);
 for(let row=1;row<11;row++)poly(ctx,[project(0,row*68/11),project(105,row*68/11)],false);
 ctx.strokeStyle='#fff';ctx.lineWidth=1.7;goal(ctx,0);goal(ctx,105);
}
