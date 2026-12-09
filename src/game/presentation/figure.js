import {orientFootballPose,directionalFootballAnchors} from '../motion-directions.js';

// Stable head identity: side + shirt number selects one cell in a team atlas.
// The face may mirror with body direction, but it is never chosen again per frame.
const PORTRAIT_CELL=128;
const portraits=typeof Image==='undefined'?[]:[new Image(),new Image()];
if(typeof document!=='undefined')portraits.forEach((portrait,side)=>{
 portrait.src=new URL(`/game-v5-28-preferences/assets/portrait-team-${side}.webp`,document.baseURI).href;
});
export function getMangaPortraitCell(side,num){
 const img=portraits[side];
 if(!img||!img.complete||!img.naturalWidth)return null;
 const index=Math.max(0,Math.min(15,(num||1)-1));
 return {image:img,sx:(index%4)*PORTRAIT_CELL,sy:Math.floor(index/4)*PORTRAIT_CELL,sw:PORTRAIT_CELL,sh:PORTRAIT_CELL};
}
const colorFor=(side,keeper)=>side===0?(keeper?'#f5c518':'#1e6fff'):(keeper?'#7dff6a':'#e53935');
const clamp=x=>Math.max(0,Math.min(1,x));
// Keeper hands use a stable tone close to each player's portrait.
const skinTones=[
 ['#8e5537','#f8c089','#7d4d32','#f8be8b','#cf8852','#e39d61','#facea3','#eeab73','#ab643a','#fcbf8f','#ea9c5d','#f6c092','#d6985d','#b87646','#fcbd8a','#f6b276'],
 ['#d2935d','#f8bf8c','#e49d61','#c18253','#704735','#fbd0ad','#985b38','#f9c399','#fbbe86','#fbc5a0','#f8c094','#e3a06b','#f9b37c','#f8c6a2','#cd804b','#fbc396']
];
export const footballSkinTone=(side,num)=>skinTones[side]?.[num-1]||'#d4a17c';
function drawHead(ctx,shoulder,r,mirror,side,num,bodyAngle,headDiameterR,headAnchor,headAngleDegrees,headSample,headSeatR,headSideR,scan,measureTop){
 // The regenerated atlas ends at the jaw: the same point in the head and shirt
 // remains joined while the face makes a smaller, capped lean than the torso.
 const previewSample=headSample||(typeof globalThis.__footballPortraitSample==='function'?globalThis.__footballPortraitSample(side,num):null);
 const bodyDegrees=bodyAngle*180/Math.PI;
 const fallbackAngle=previewSample?.normalized?Math.max(-42,Math.min(42,bodyDegrees*.6)):Math.max(-8,Math.min(8,bodyDegrees*.25));
 const headAngle=(Number.isFinite(headAngleDegrees)?headAngleDegrees:fallbackAngle)*Math.PI/180;
 const seatR=Number.isFinite(headSeatR)?headSeatR:previewSample?.normalized&&Number.isFinite(globalThis.__footballPortraitSeatR)?globalThis.__footballPortraitSeatR:0;
 // Positive side offset follows the face: right-facing moves right and
 // left-facing moves left. Both axes rotate with the torso, not the screen.
 const sideR=Number.isFinite(headSideR)?headSideR:previewSample?.normalized&&Number.isFinite(globalThis.__footballPortraitSideR)?globalThis.__footballPortraitSideR:0;
 const facing=mirror?-1:1;
 const seated={
  x:shoulder.x+(-Math.sin(bodyAngle)*seatR+Math.cos(bodyAngle)*facing*sideR)*r,
  y:shoulder.y+(Math.cos(bodyAngle)*seatR+Math.sin(bodyAngle)*facing*sideR)*r
 };
 ctx.save();ctx.translate(seated.x,seated.y);ctx.rotate(headAngle-facing*scan*12*Math.PI/180);ctx.scale(facing*(1-.07*scan),1);
 const size=headDiameterR*r;
 const anchorX=headAnchor?headAnchor[0]/PORTRAIT_CELL:.33;
 const anchorY=headAnchor?headAnchor[1]/PORTRAIT_CELL:.8;
 const portrait=portraits[side],index=Number(num)-1;
 // The measured upper edge includes the portrait's actual scale, tilt and jaw anchor.
 const measure=(left,top,width,height)=>{
  if(!measureTop)return;
  const m=ctx.getTransform();
  measureTop(m.f+Math.min(m.b*left,m.b*(left+width))+Math.min(m.d*top,m.d*(top+height)));
 };
 if(previewSample?.image?.complete&&previewSample.image.naturalWidth){
  const {image,sx,sy=0,sw,sh=sw}=previewSample;
  if(previewSample.normalized){
   // Normalize against the same torso radius: tall or visually dense heads
   // shrink uniformly while the jaw anchor remains attached to the shirt.
   const fittedSize=size*(Number.isFinite(previewSample.fitScale)?previewSample.fitScale:1);
   const height=fittedSize*sh/sw;
   measure(-previewSample.anchorX*fittedSize,-previewSample.anchorY*height,fittedSize,height);
   ctx.drawImage(image,sx,sy,sw,sh,-previewSample.anchorX*fittedSize,-previewSample.anchorY*height,fittedSize,height);
  }else{measure(-anchorX*size,-anchorY*size,size,size);ctx.drawImage(image,sx,sy,sw,sh,-anchorX*size,-anchorY*size,size,size);}
 }
 else if(portrait?.complete&&portrait.naturalWidth&&Number.isInteger(index)&&index>=0&&index<16){
  measure(-anchorX*size,-anchorY*size,size,size);
  ctx.drawImage(portrait,index%4*PORTRAIT_CELL,Math.floor(index/4)*PORTRAIT_CELL,PORTRAIT_CELL,PORTRAIT_CELL,-anchorX*size,-anchorY*size,size,size);
 }
 else{measure(-.34*size,-.80*size,.92*size,.92*size);ctx.fillStyle=footballSkinTone(side,num);ctx.beginPath();ctx.arc(.12*size,-.34*size,.46*size,0,Math.PI*2);ctx.fill();}
 ctx.restore();
}
function drawKeeperArms(ctx,pivot,r,color,hands,motion,skin){
 const shoulder={x:pivot.x,y:pivot.y-2.04*r*.78};
 const positions={open:[[-1.95,-.55],[1.95,-.55]],save:[[-2,.35],[-1.2,-.55]],punch:[[-3,-1.6],[1.45,-.3]]}[hands]||[[-1.95,-.55],[1.95,-.55]];
 ctx.save();ctx.strokeStyle=color;ctx.lineWidth=r*.43;ctx.lineCap='round';ctx.lineJoin='round';
 for(let i=0;i<2;i++){
  const [dx,dy]=positions[i],sign=i?1:-1,rest={x:shoulder.x+dx*r,y:shoulder.y+dy*r};
  const active=motion?.target&&(hands==='save'||hands==='punch'&&i===0),u=active?clamp(motion.reach||0):0;
  const target=hands==='save'?{x:(motion?.target?.x||rest.x)+(i?-.22:.22)*r,y:(motion?.target?.y||rest.y)+(i?-.15:.15)*r}:motion?.target;
  const hand={x:rest.x+(active?target.x-rest.x:0)*u,y:rest.y+(active?target.y-rest.y:0)*u};
  const elbow={x:shoulder.x+(hand.x-shoulder.x)*.56+sign*r*.3,y:shoulder.y+(hand.y-shoulder.y)*.56-r*.22};
  ctx.beginPath();ctx.moveTo(shoulder.x+sign*r*.57,shoulder.y);ctx.lineTo(elbow.x,elbow.y);ctx.lineTo(hand.x,hand.y);ctx.stroke();
  ctx.fillStyle=skin;ctx.beginPath();ctx.arc(hand.x,hand.y,r*.23,0,Math.PI*2);ctx.fill();
 }
 ctx.restore();
}
export function prepareFootballFigure(root,radius,rawPose,screenDirection,{slide=false,q=0}={}){
 const oriented=orientFootballPose(rawPose,screenDirection,{slide,radius,q});
 return {oriented,anchors:directionalFootballAnchors(root,radius,oriented)};
}
export function drawFootballFigure(ctx,{radius,figure,side,num,goalkeeper=false,offset={x:0,y:0},keeperHands='open',keeperMotion=null,headDiameterR=4.5,headAnchor=null,headAngleDegrees=null,headSample=null,headSeatR=null,headSideR=null,controlScan=0,measureHeadTop=null}){
 const r=radius,{oriented,anchors:a}=figure,pose=oriented.pose,d=oriented.direction,color=colorFor(side,goalkeeper),skin=footballSkinTone(side,num);
 const pivot={x:a.pivot.x+(offset.x||0),y:a.pivot.y+(offset.y||0)};
 const theta=(oriented.slideWeight>.04?Math.sign(d.x||1)*Math.min(76,oriented.slideWeight*76):pose.lean)*Math.PI/180;
 const face=Number.isFinite(pose.bodyFaceX)&&Math.abs(pose.bodyFaceX)>.08?Math.sign(pose.bodyFaceX):d.x<0?-1:1;
 if(goalkeeper&&keeperHands!=='hidden')drawKeeperArms(ctx,pivot,r,color,keeperHands,keeperMotion,skin);
 ctx.save();ctx.translate(pivot.x,pivot.y);ctx.rotate(theta);
 // Keep the approved rounded shoulder and rectangular shirt, without a neck,
 // collar or extra sleeves. The jaw cutout is drawn over its top edge below.
 ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-.42*r,-2.48*r);
 ctx.quadraticCurveTo(-.95*r,-2.42*r,-1.12*r,-1.78*r);
 ctx.lineTo(-.75*r,-1.25*r);ctx.lineTo(.75*r,-1.25*r);
 ctx.lineTo(1.12*r,-1.78*r);ctx.quadraticCurveTo(.95*r,-2.42*r,.42*r,-2.48*r);
 ctx.closePath();ctx.fill();
 ctx.restore();
 ctx.save();ctx.translate(pivot.x,pivot.y);ctx.rotate(theta);ctx.fillStyle=color;
 ctx.fillRect(-.75*r,-2.04*r,1.5*r,2.04*r);
 ctx.fillStyle='rgba(0,0,0,.16)';ctx.fillRect(face<0?-.75*r:.59*r,-2.04*r,.16*r,2.04*r);
 ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font=`bold ${1.1*r}px system-ui`;
 ctx.fillText(String(num),0,-.73*r);
 ctx.restore();
 const shoulder={x:pivot.x+Math.sin(theta)*2.32*r,y:pivot.y-Math.cos(theta)*2.32*r};
 drawHead(ctx,shoulder,r,face<0,side,num,theta,headDiameterR,headAnchor,headAngleDegrees,headSample,headSeatR,headSideR,controlScan,measureHeadTop);
 return a;
}
