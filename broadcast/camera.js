// All coordinates are already in pitch metres in the timeline's attacking frame.
// Solve the replay rigs once. Rendering (including scrubbing) has no history.
const {max,min,abs,hypot,atan,PI}=Math;
const clamp=(x,l=0,h=1)=>max(l,min(x,h)),mix=(a,b,u)=>a+(b-a)*u;
const smooth=u=>(u=clamp(u),u*u*(3-2*u));
function rail(x,lo,hi,r){
 const knee=t=>t<=-r?0:t>=r?t:(t+r)**2/(4*r);
 return lo+knee(x-lo)-knee(x-hi)
}
function focus(track,t,end,first=0){
 let x=0,z=0,w=0;
 const last=max(0,min(end*60-1,track.length-2));
 for(let k=-31;k<=31;k++){
  const u=clamp(t*60+k,first,last),j=Math.floor(u),a=32-abs(k);
  x+=mix(track[j][0],track[j+1][0],u-j)*a;
  z+=mix(track[j][1],track[j+1][1],u-j)*a;w+=a
 }
 return [x/w,z/w]
}
function wide(f,track){
 const {clip,index:i,t}=f,{restartTime,view}=clip;
 if(i===5){
  // A centre kick can itself be a long ball. Never read the previous goal
  // into this filter, even when seeking backwards.
  const [x,z]=focus(track,t,clip.stop+.02,Math.round(restartTime*60));
  const near=rail((z-34)*view/26,0,1,.1);
  return [x*.53+24.67,23.6+near*5,34+view*42.7,x,.7,z,27.35+near*15]
 }
 const [x,z]=focus(track,t,restartTime),[next]=focus(track,t+.45,restartTime);
 const push=smooth((x-66)/28);
 const cx=rail(x+(next-x)*.35+1.22,13,95.6,4)+rail((x-68)/9,0,1,.3)*rail((91-x)/10,0,1,.3)*2.5;
 const cz=mix(z,34.4,push*.43*smooth((min(z,68-z)-3)/12));
 const near=rail((cz-34)*view/26,0,1,.1);
 return [cx*.53+24.67,23.6-3.18*push+near*5,34+view*42.7,cx,.7,cz,27.35-3.55*push+near*15]
}
function portrait(f){
 const {clip,p,t}=f,{hero,goalTime,wing}=clip,a=p[hero],v=smooth((t-goalTime-1)/4.18);
 return [a.x+2.41+1.66*v,1.45+.16*v,a.z+wing*(4.97-2.72*v),a.x-.25,1.24+.19*v,a.z-.12*wing,25.5-3.25*v]
}

// Smooth, time-parametrized rails. Freeze the strike axis at contact to avoid
// whip pans if the shooter runs across the goal or turns to celebrate.
function replay(clip,t,i,rig){
 const p=rawAngle(clip,t,i,rig);
 if(rig.back)for(let j=0;j<3;j++)p[j]+=rig.back*(p[j]-p[j+3]);
 return p
}
function rawAngle(clip,t,i,rig){
 const {shotTime,goalTime}=clip;
 const {strike,lead,end,dx,dz}=clip.camera;
 const run=smooth((t-shotTime+.95)/1.03);
 const x=mix(lead.x,strike.x,run),z=mix(lead.z,strike.z,run);
 const [tx,ty,tz]=end,{side,lift,pull}=rig;
 const u=smooth((t-shotTime+.13)/(goalTime-shotTime+.23));
 const h=mix(1.02,clamp(ty*.65+.38,.68,1.72),u);
 if(i===2){
  const range=clamp(tx-strike.x,7,33);
  const gap=max(15.4,range*.93+6)+abs(tz-strike.z)*.52+pull;
  const az=rail((z+tz)*.5+side*(gap-u*1.55),-6.6,74.6,2);
  return [min(102.4-(rig.retreat||0),x+range*.18-2.86+.72*u-(rig.retreat||0)),2.17+range*.054+lift,az,
   mix(x,tx,.42+.53*u),h,mix(z,tz,.42+.55*u),33.5]
 }
 if(i===3){
  const v=smooth((t-shotTime+1.21)/1.85),d=10.4-4.3*v+pull;
  return [min(102.4,x-d*dx+side*dz),3.25+.38*u+lift,rail(z-d*dz-side*dx,-6.6,74.6,2),
   mix(x,tx,.24+.66*u),h,mix(z,tz,.24+.66*u),30.5]
 }
 const v=smooth((t-shotTime+.68)/(goalTime-shotTime+1.38));
 // At an acute angle the post can hide the entire shot. A second rear
 // position looks through the opposite side of the mouth, then pulls back.
 const slide=smooth((t-goalTime+.1)/.69),tight=abs(side)>3;
 const aim=.46+.54*u;
 // For a duel that never reaches the box keep the reverse angle on the duel.
 if(max(strike.x,tx)<86)return [max(strike.x,tx)+13,2.23+lift,rail(tz+side*1.4,-6,74,2),mix(x,tx,aim),h,mix(z,tz,aim),35];
 if(abs(side)>4)return [107.94+.6*v,2.25+lift,34+side,mix(x,tx-.4,aim),h,mix(z,tz,aim),42];
 return [tight?107.31+3.4*slide:110.9,1.72+lift,34+side*(tight?1-.58*slide:1-.25*v),
  mix(x,tx-.65,aim),mix(1.05,clamp(ty*.72,.33,1.68),u),mix(z,tz,aim),42]
}

// Half vertical FOV tangent required to contain the subject in the safe frame.
// This is the same right/up/forward basis as a Y-up PerspectiveCamera.
function lens([x,y,z,tx,ty,tz]){
 const a=tx-x,b=ty-y,c=tz-z,flat=max(.001,hypot(a,c)),dist=max(.001,hypot(a,b,c));
 return (px,py,pz,r=0)=>{
  const u=px-x,v=py-y,w=pz-z,k=(u*a+w*c)/flat;
  const depth=(k*flat+v*b)/dist-r;
  if(depth<.1)return 20;
  return max((abs(w*a-u*c)/flat+r)*9/(16*.92),(abs(v*flat-k*b)/dist+r)/.89)/depth
 }
}

// Segment to ball, stopping at its near surface. Test the steel frame, not
// transparent mesh. Check a narrow body cylinder for possible occlusion.
function blockers(pos,f,clip,postsOnly=false){
 const [x,y,z]=pos,[bx,by,bz]=f.ball;
 const a=bx-x,b=by-y,c=bz-z,s=max(.001,a*a+c*c),stop=1-.094/Math.sqrt(s+b*b);
 const bar=clamp(((105-x)*a+(2.44-y)*b)/max(.001,a*a+b*b),0,stop);
 if(abs(z+c*bar-34)<3.73&&(x+a*bar-105)**2+(y+b*bar-2.44)**2<.089**2)return 24;
 for(const pz of [30.34,37.66]){
  const u=clamp(((105-x)*a+(pz-z)*c)/s,0,stop);
  if(y+b*u<2.52){
   const d2=(x+a*u-105)**2+(z+c*u-pz)**2;
   if(d2<.071**2)return 4200;
   if(d2<.12**2)return 180;
  }
  if(abs(c)>.01){
   const q=(pz-z)/c,h=y+b*q,g=x+a*q-105;
   if(q>0&&q<stop&&g>=0&&g<=2.4&&(h<.088||abs(h-2.46)<.04||abs(g-2.36+.255*h)<.05))return 16
  }
 }
 if(postsOnly)return 0;
 let risk=0;
 for(const id of clip.ids){
  const p=f.p[id];
  if(!p||id===clip.keeper&&(clip.caught??!clip.goal)&&f.t>=clip.goalTime-.1)continue;
  const u=((p.x-x)*a+(p.z-z)*c)/s;
  if(u<=0||u>=stop)continue;
  const h=y+b*u;
  if(h<.19||h>(p.dive>.5?.94:1.86))continue;
  const d2=(x+a*u-p.x)**2+(z+c*u-p.z)**2;
  if(d2<.31**2)risk=max(risk,d2<.218**2?1:.24)
 }
 return risk
}

function inspect(clip,rig,index,frames){
 let needed=0,risk=0,context=0,previous;
 for(const f of frames){
  const pos=replay(clip,f.t,index,rig),fit=lens(pos);
  needed=max(needed,fit(...f.ball,.12));
  const a=f.p[clip.hero],k=f.p[clip.keeper],dt=f.t-clip.shotTime;
  if(dt<=.16)needed=max(needed,fit(a.x,.09,a.z),fit(a.x,1.84,a.z));
  if(dt>=-.12&&f.t<=clip.goalTime+.19){
   if(k&&hypot(k.x-clip.camera.end[0],k.z-clip.camera.end[2])<8)
    context=max(context,fit(k.x,.12,k.z),fit(k.x,k.dive>.5?.94:1.78,k.z));
   if(index===2)needed=max(needed,fit(105,1.22,34));
   else if(index!==4&&clip.camera.end[0]>98)context=max(context,fit(105,1.22,34))
  }
  const w=abs(dt)<.16||abs(f.t-clip.goalTime)<.15?2:1;
  risk+=w*blockers(pos,f,clip);
  // A trajectory can cross the thin upright between two samples. Densify
  // the geometric test without resampling all players or changing the film.
  if(previous&&previous.t<f.t&&(index===4||max(f.ball[0],previous.ball[0])>104.75)){
   for(let n=1;n<5;n++){
    const t=mix(previous.t,f.t,n/5),ball=f.ball.map((b,j)=>mix(previous.ball[j],b,n/5));
    if(blockers(replay(clip,t,index,rig),{ball},clip,true)){risk+=26;break}
   }
  }
  previous=f;
  rig.base=pos[6]
 }
 const angle=tan=>atan(tan)*360/PI;
 const extra=angle(context);
 rig.fov=max(rig.base,angle(needed),min(rig.base+(index===4?13:6),extra));
 return risk*2.2+max(0,extra-rig.fov)*.65+(rig.fov-rig.base)*.9+max(0,rig.fov-52)*6+rig.lift*1.8+rig.pull*.4
}

function choose(clip,c,sample){
 const {index:i,from,to}=c;
 const {end}=clip.camera;
 const sign=end[2]>34?1:-1,off=Math.sign(clip.offset)||1;
 const sides=i===2?[-sign,sign]:i===3?[5*off,-5*off,3*off,-3*off,7.3*off,-7.3*off]:[2.95*sign,-2.95*sign,1.26*sign,-1.26*sign,3.48,-3.48];
 if(i===4)sides.push(7.85*sign,12*sign,17*sign,-7.85*sign,-12*sign);
 // Use a common time grid across angles so the player poses are sampled once.
 const times=new Set([from,to,clip.shotTime,clip.goalTime]);
 for(let j=Math.ceil(from*30);j<to*30;j++)times.add(j/30);
 for(let j=0;j<=(to-from)*30;j++)times.add(from+j/30);
 const frames=[...times].sort((a,b)=>a-b).map(sample);
 let best,score=Infinity;
 for(const lift of [0,i===4?.66:1.24,3.3]){
  for(const side of sides){
   const rig={side,lift,pull:lift&&i!==4?2.1:0};
   let cost=inspect(clip,rig,i,frames);
   // Footage with a wide deflection needs a more distant lens, not a fisheye.
   if(rig.fov>57){
    for(let step=0;step<4&&rig.fov>57;step++){
     rig.back=(rig.back||0)+.35;
     cost=inspect(clip,rig,i,frames)
    }
    cost+=rig.back*3
   }
   cost+=i===4&&abs(side)>3?19:0;
   if(cost<score){best=rig;score=cost}
   if(score<.01)return best
  }
  if(score<1.5)break
 }
 if(i===3&&score>2){
  // When shooting almost along the goal line a regular trailing camera can
  // see the entire incoming trajectory and still lose the finish to a post.
  for(const side of [-11,11,-14,14])for(const lift of [1,4]){
   const rig={side,lift,pull:3};
   const cost=inspect(clip,rig,i,frames)+5;
   if(cost<score&&rig.fov<66){best=rig;score=cost}
  }
 }
 if(i===3&&score>80){
  // Near the end line, align a higher trailing mount with the middle
  // of the net, leaving an oblique sight line past the near upright.
  for(const side of [-18,18,-22,22,0,3,-3])for(const lift of [2,6.5,10]){
   const rig={side,lift,pull:6};
   const cost=inspect(clip,rig,i,frames)+16;
   if(cost<score&&rig.fov<59){best=rig;score=cost}
  }
 }
 if(i===4&&score>2){
  // An incoming ball can be outside the upright before coming back inside.
  // Try the raised reverse mount only when both low mounts are obscured.
  for(const side of [1.9,-1.9,.1,5.9,-5.9,7.2,-7.2])for(const lift of [5.4,8.4,11]){
   const rig={side,lift,pull:0};
   const cost=inspect(clip,rig,i,frames)+3;
   if(cost<score){best=rig;score=cost}
  }
 }
 if(i===2&&score>2){
  for(const side of sides)for(const retreat of [5,10,15]){
   const rig={side,lift:.65,pull:0,retreat};
   const cost=inspect(clip,rig,i,frames)+retreat*.5;
   if(cost<score){best=rig;score=cost}
  }
 }
 return best
}

export function plan(clip,track){
 if(clip.camera)return clip.camera;
 const cache=new Map();
 const sample=t=>{if(!cache.has(t))cache.set(t,clip.sample(t));return cache.get(t)};
 const strike=sample(clip.shotTime).p[clip.hero];
 const lead=sample(max(0,clip.shotTime-.95)).p[clip.hero];
 const end=sample(clip.goalTime).ball;
 const a=end[0]-strike.x,c=end[2]-strike.z,d=hypot(a,c);
 const data=clip.camera={strike,lead,end,dx:d>.2?a/d:1,dz:d>.2?c/d:0,rigs:{}};
 for(const chapter of clip.chapters){
  const i=chapter.index;
  if(i>=2&&i<=4)data.rigs[i]=choose(clip,chapter,sample)
 }
 // Plan smooth framing envelopes. The lens opens before a long diagonal
 // and eases back after the receiver and the ball converge.
 data.live={};
 for(const chapter of clip.chapters){
  const {from,to,index}=chapter;if(index!==0&&index!==5)continue;
  const grid=[],count=Math.ceil((to-from)*30);
  for(let j=0;j<=count;j++){
   const f=clip.sample(min(to,from+j/30));f.index=index;
   const row=wide(f,track),p=f.p[f.focus],fit=lens(row);
   const need=max(fit(...f.ball,.2),fit(p.x,1,p.z,.47));
   row[6]=max(row[6],atan(need)*360/PI+1.12);
   grid.push(row)
  }
  const angle=grid.map(v=>v[6]);
  for(let j=0;j<=count;j++){
   let v=angle[j];
   for(let k=max(0,j-44);k<=min(count,j+44);k++)
    v=max(v,angle[k]-((k-j)/6)**2*.72);
   grid[j][6]=v
  }
  // Cover the framing requirement first. Smooth its upper envelope rather
  // than snapping the zoom as the possession marker changes on a long ball.
  const pad=14,dilated=grid.map((_,j)=>{
   let m=0;for(let k=max(0,j-pad);k<=min(count,j+pad);k++)m=max(m,grid[k][6]);return m
  });
  grid.forEach((p,j)=>{
   let a=0;
   for(let k=-pad;k<=pad;k++)a+=dilated[clamp(j+k,0,count)]*(pad+1-abs(k));
   const fov=a/((pad+1)**2),scale=max(1,Math.tan(fov*PI/360)/Math.tan(25*PI/180));
   if(scale>1){
    for(let d=0;d<3;d++)p[d]=p[d+3]+(p[d]-p[d+3])*(1+(scale-1)*1.25);
   }
   p[6]=min(fov,50)
  });
  data.live[index]={grid,from}
 }
 return data
}

export function frame(f,cam,sun,track){
 const {clip,index:i}=f;
 const data=clip.camera||plan(clip,track),rig=data.rigs[i];
 let railPose;
 if(!rig&&i!==1){
  const {grid,from}=data.live[i],q=clamp((f.t-from)*30,0,grid.length-1),k=Math.floor(q);
  railPose=grid[k].map((v,j)=>mix(v,grid[min(grid.length-1,k+1)][j],q-k))
 }
 const [x,y,z,tx,ty,tz,fov]=rig?replay(clip,f.t,i,rig):i===1?portrait(f):railPose;
 cam.position.set(x,y,z);cam.near=i===0||i===5?8:.065;cam.fov=rig?rig.fov:fov;
 cam.lookAt(tx,ty,tz);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 if(sun&&clip.sun){
  sun.target.position.set(tx,0,tz);
  sun.position.copy(sun.target.position).add(clip.sun)
 }
 return hypot(tx-x,ty-y,tz-z)
}
