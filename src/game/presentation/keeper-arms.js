// Arm lengths are measured in torso radii. The shoulder rotates with the shirt.
const upper=.84, lower=.86;
const mix=(a,b,t)=>a+(b-a)*t;
function fromShoulder(p,r,theta,side,x,y){
 const dx=(side*.66+x)*r,dy=(-1.68+y)*r;
 return {x:p.x+dx*Math.cos(theta)-dy*Math.sin(theta),y:p.y+dx*Math.sin(theta)+dy*Math.cos(theta)};
}
export function keeperArms(p,r,theta,mode,motion){
 const target=motion?.target,reach=Math.max(0,Math.min(1,motion?.reach||0));
 const lead=motion?.lead===-1||motion?.lead===1?motion.lead:target?.x<p.x?-1:1;
 const single=mode==='punch'||mode==='fist';
 return [-1,1].map(side=>{
  const shoulder=fromShoulder(p,r,theta,side,0,0);
  const folded=mode==='fist';
  const rest=fromShoulder(p,r,theta,side,side*(folded?.30:1.05),folded?.70:.24);
  const active=!!target&&(mode==='save'||mode==='hold'||single&&side===lead);
  const line=active?Math.hypot(target.x-shoulder.x,target.y-shoulder.y)||1:1;
  const tx=active?target.x+(single?(shoulder.x-target.x)/line*.61:side*.68)*r:rest.x;
  const ty=active?target.y+(single?(shoulder.y-target.y)/line*.61*r:0):rest.y;
  const dx=mix(rest.x,tx,reach)-shoulder.x,dy=mix(rest.y,ty,reach)-shoulder.y;
  const distance=Math.hypot(dx,dy),ux=distance?dx/distance:side,uy=distance?dy/distance:0;
  const d=Math.max(.12,Math.min(upper+lower-.01,distance/r));
  const along=(upper*upper-lower*lower+d*d)/(2*d),bend=Math.sqrt(Math.max(0,upper*upper-along*along));
  const elbow={x:shoulder.x+r*(ux*along-side*uy*bend),y:shoulder.y+r*(uy*along+side*ux*bend)};
  return {shoulder,elbow,closed:mode==='fist'&&side===lead,hand:{x:shoulder.x+ux*d*r,y:shoulder.y+uy*d*r}};
 });
}
export function drawKeeperArms(ctx,p,r,theta,color,mode,motion,skin){
 const arms=keeperArms(p,r,theta,mode,motion);
 ctx.save();ctx.strokeStyle=color;ctx.lineWidth=r*.43;ctx.lineCap='round';ctx.lineJoin='round';
 for(const {shoulder,elbow,hand} of arms){
  ctx.beginPath();ctx.moveTo(shoulder.x,shoulder.y);ctx.lineTo(elbow.x,elbow.y);ctx.lineTo(hand.x,hand.y);ctx.stroke();
  ctx.fillStyle=skin;ctx.beginPath();ctx.arc(hand.x,hand.y,r*.27,0,Math.PI*2);ctx.fill();
 }
 ctx.restore();return arms;
}
