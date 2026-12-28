import {bearing,sine,cosine} from './world.mjs';
import {topSpeed,clamp,len,gap,wrap,dir,depth,pos,target,note,strike,R} from './world.mjs';
export function aimLine(a,b,q){
 const dx=b.x-a.x,dz=b.z-a.z;
 const t=clamp(((q.x-a.x)*dx+(q.z-a.z)*dz)/Math.max(.01,dx*dx+dz*dz));
 return [t,len(q.x-a.x-dx*t,q.z-a.z-dz*t)]
}
export function offLine(w,s){
 let first=0,second=0;
 for(const q of w.teams[1-s])if(!q.out){
   const d=depth(w,s,q.x);
   if(d>first){second=first;first=d}else if(d>second)second=d
 }
 return Math.max(52.5,second,depth(w,s,w.ball.x))
}
export function nearest(w,s,b,fieldOnly=false){
 let best=null,d=1e4;
 for(const q of w.teams[s]){
  if(q.out||(!q.i&&fieldOnly))continue;
  const g=gap(q,b);if(g<d){d=g;best=q}
 }
 return [best,d]
}
export function gain(w,p){
 if(gap(p,w.ball)>.8)throw Error('control beyond reach');
 w.deflected=null;w.own=p;w.last=p;w.flight=null;p.since=w.t;p.next=w.t+.045+w.rand()*.045;
 p.lastContact=w.t;p.touch=w.t+.08;p.pending=null;p.idea=null;w.claimUntil=w.t+.12;
 const b=w.ball;b.vx=p.vx*.56;b.vz=p.vz*.56;b.vy=0;
 note(w,'trap',p)
}
function value(w,p){
 const d=dir(w,p.s),D=depth(w,p.s,p.x),g=105-D,u=Math.abs(p.z-34);
 const opposing=w.teams[1-p.s],pressure=nearest(w,1-p.s,p)[1];
 const goal=pos(w,p.s,105,34),range=gap(p,goal);
 const deep=D>85&&u>14,carryTime=w.t-p.since;
 const line=offLine(w,p.s);
 // Only a defender who is free to challenge can force a hurried pass.
 let danger=0;
 for(const f of opposing){
   if(f.out||f.lock>w.t+.12||f.ready>w.t+.12)continue;
   const bx=w.ball.x-f.x,bz=w.ball.z-f.z;
   const risk=2.86-len(bx+(w.ball.vx-f.vx)*.11,bz+(w.ball.vz-f.vz)*.11);
   danger=Math.max(danger,risk*(f.tryAt>w.t?.78:1))
 }
 let plan={score:-100};
 function offer(type,x,z,score,extra={}){
  if(score>plan.score)plan={type,x,z,score,...extra}
 }
 let inBox=0;
 for(const f of w.teams[p.s])if(!f.out&&p!==f&&depth(w,p.s,f.x)>86&&Math.abs(f.z-34)<17)inBox++;
 // Compare available directions on the pitch. Never reserve the test point.
 const forward=deep?bearing(34-p.z,Math.max(.2,g-5)):bearing((34-p.z)*.64,Math.max(3,g-1));
 for(const turn of [0,.42,-.42,.86,-.86,1.33,-1.33,2.08,-2.08]){
  const a=forward+turn,x=p.x+d*5.1*cosine(a),z=p.z+5.1*sine(a);
  if(x<.55||x>104.45||z<.6||z>67.4)continue;
  let room=8;
  for(const q of opposing)if(!q.out){
   const [t,h]=aimLine(p,{x,z},{x:q.x+q.vx*.27,z:q.z+q.vz*.27});
   room=Math.min(room,h+(1-t)*.45)
  }
  const merit=1.8+Math.min(4.8,room)*1.08+cosine(turn)*3.6-3.4*Math.max(0,2.1-room)
      +1.05+.45*p.pref.xBall-.57*carryTime-1.35*Math.max(0,3-pressure)+(deep&&!inBox?-3:0)
      +.16*(p.dribble-5)+(p.i===0?-14:0);
  offer('carry',x,z,merit,{pace:clamp((D<63?2.65:3.8)+.43*room+.1*p.carry,3,7.7)})
 }
 if(p.i&&pressure<2.3&&carryTime<.85){
   const f=nearest(w,1-p.s,p)[0],a=bearing(p.z-f.z,p.x-f.x);
   offer("shield",clamp(p.x+cosine(a)*1.8,.3,104.7),clamp(p.z+sine(a)*1.8,.3,67.7),5.5-carryTime*3,{pace:2.4})
 }
 if(deep&&!inBox&&pressure>3)offer('hold',p.x-d*1.8,p.z+(34-p.z)*.08,9-carryTime*.5,{pace:1.25});
 for(const q of w.teams[p.s]){
   if(p===q||q.out||(!q.i&&D>35))continue;
   const length=gap(p,q);
   if(length<3.2||length>48)continue;
   const foot=depth(w,p.s,q.x);
   if(foot>line+.08)continue;
   const eta=clamp(length/(10+length*.39),.25,2);
   const x=clamp(q.x+q.vx*eta*.78,.9,104.1),z=clamp(q.z+q.vz*eta*.78,1.1,66.9);
   const progress=d*(x-p.x),left=Math.abs(34-z),slot=depth(w,p.s,x)>86&&left<15;
   const cross=u>15&&D>78&&slot;
   let block=0,space=12;
   const ballPath={x,z};
   for(const f of opposing){
    if(f.out)continue;
    const [t,h]=aimLine(w.ball,ballPath,f);
    const available=Math.max(0,t*eta-.15);
    const cover=len(f.x+f.vx*Math.min(.34,available)-p.x-(x-p.x)*t,f.z+f.vz*Math.min(.34,available)-p.z-(z-p.z)*t);
    if(t>0&&h<.79)block=Math.max(block,clamp(1.3-h*.7));
    if(t>.04&&t<1)block=Math.max(block,clamp(1-(cover-.55)/(.85+4.7*available)));
    if(t>.03&&t<.96)block=Math.max(block,clamp(1-h/(1.04+eta*t*1.6)));
    space=Math.min(space,gap(f,ballPath))
   }
   const loft=(cross&&length>13)||(length>23&&block>.18);
   const score=1.81+clamp(progress,-15,23)*.21+.38*Math.min(space,8)
      -Math.max(0,length-15)*.23-(loft?3.7:9)*block
      -Math.max(0,3.9-space)*1.45
      +1.26*danger-.37*p.pref.xBall+.48*Math.min(4,carryTime)
      +(cross?5.1:slot&&left<u?2.6:0)+(p.i===0?7:0)+(p.prev===q.id&&carryTime<1.4?-2.8:0)
      +.038*p.pref.xRisk*progress+.038*p.pref.xWidth*(left-u)+.37*w.rand();
   offer('pass',x,z,score,{to:q.id,loft,cross})
 }
 if(range<27&&g>.3){
   let congestion=0;
   for(const f of opposing)if(!f.out&&f.i){
    const [t,h]=aimLine(p,goal,f);if(t>0&&t<1)congestion+=Math.max(0,1-h/1.55);
   }
   const score=16.36-.54*range-.35*u-3.6*congestion-4*Math.max(0,u/Math.max(1,g)-.75)
     +.58*p.pref.xFinish+.28*(p.shoot-5);
   offer('shot',goal.x,34+(w.teams[1-p.s][0].z>34?-1:1)*2.5,score)
 }
 if(plan.score===-100||!p.i&&pressure<4&&plan.score<6)
  offer('clear',p.x+d*39,clamp(34+(p.z-34)*1.3,3,65),20,{loft:true});
 return plan
}
const passSpeed=(length,high)=>high?clamp(length*.55+3,12,25):clamp(10+length*.48,11,25);
function stepClear(w,p,a){
 const b=w.ball,dx=a.x-b.x,dz=a.z-b.z,L=Math.max(.01,len(dx,dz));
 for(const q of w.teams[1-p.s]){
  if(q.out||q.lock>w.t||gap(q,b)>2.4)continue;
  // Only extrapolate velocities already visible to the passer.
  const speed=passSpeed(L,a.loft),vx=speed*dx/L-q.vx,vz=speed*dz/L-q.vz;
  for(const dt of [.02,.04,.06]){
   const x=b.x-q.x+dt*vx,z=b.z-q.z+dt*vz,d=len(x,z);
   if(q.ready>w.t+dt||d>.795||d>.24&&x*vx+z*vz>0)continue;
   return false
  }
 }
 return true
}
export function release(w,p,a){
 const b=w.ball;
 if(gap(p,b)>.81||b.y>.84&&!a.throw)return false;
 const dist=gap(b,a),shot=a.type==='shot',loft=a.loft;
 const err=shot?(.56+.13*(10-p.shoot))*(.48+dist/23):(.13+.061*(10-p.pass))*Math.min(2.1,dist/15);
 const noise=()=>w.rand()+w.rand()+w.rand()-1.5;
 const strength=shot?21+p.shoot*.62+w.rand()*2.5:passSpeed(dist,loft);
 const vy=shot?(a.penalty?2:1.1)+dist*.192+noise()*2.1:loft?clamp(dist/strength*4.9-1,3,9.4):0;
 const x=a.x+noise()*err,z=a.z+noise()*err*(shot?2.95:1.25);
 strike(b,x,z,strength,vy);
 w.own=null;w.last=p;p.pending=null;p.idea=null;p.lock=w.t+.16;p.next=w.t+.06;
 p.face=bearing(x-b.x,z-b.z);p.faceUntil=w.t+.13;
 const hit=note(w,a.type,p,{restart:a.restart||null,to:a.to||0,loft:!!loft,cross:!!a.cross});
 w.flight={type:a.type,from:p.id,s:p.s,to:a.to||0,time:w.t,hit,loft,ignore:w.t+.23};
 if(w.onRelease)w.onRelease(w,p,a);
 return true
}
function aShort(w,p,plan){return gap(plan,p)<17&&depth(w,p.s,p.x)<66}
function reposition(w,p,b){
 // A blocked plant is a football decision. Touch away from the bodies
 // preventing the turn, then read the new situation with both sides free.
 let best=-Infinity,point;
 const baseAngle=bearing(b.z-p.z,b.x-p.x);
 for(let i=0;i<16;i++){
   const a=baseAngle+i*Math.PI/8,dx=cosine(a),dz=sine(a);
   const q={x:b.x+dx*2.9,z:b.z+dz*2.9};
   if(q.x<.25||q.x>104.75||q.z<.25||q.z>67.75)continue;
   let room=6;
   for(const f of w.players)if(f!==p&&!f.out){
    const [t,h]=aimLine(b,q,f);
    if(t>.025)room=Math.min(room,h+(1-t)*.2)
   }
   const rank=Math.min(3,room)+.48*cosine(a-baseAngle)+.35*dx*dir(w,p.s);
   if(rank>best){best=rank;point=q}
 }
 if(!point)return;
 strike(b,point.x,point.z,clamp(2.6+best*.47,2.5,4.25));
 p.lastContact=w.t;p.touch=w.t+.26;p.pending=null;p.idea=null;p.faceUntil=0;p.next=w.t+.21;
 target(p,point.x,point.z,4.65,'escape');note(w,'drive',p,{escape:true});
 w.stats.escapes=(w.stats.escapes||0)+1
}
export function control(w,p){
 const b=w.ball;
 if(w.t-(p.lastContact??p.since)>1.18&&gap(b,p)<=.78&&len(b.vx,b.vz)<.68&&b.y<.35&&!(p.hands&&w.t<p.hands+.65)){
   reposition(w,p,b);return
 }
 if(p.job==='escape'&&w.t<p.next)return;
 if(w.t>=p.next){
   const chosen=value(w,p);
   const prev=p.idea;
   if(!p.pending||p.pending.at-w.t>.087){
    if(prev&&prev.type!==chosen.type)w.stats.reconsider=(w.stats.reconsider||0)+1;
    p.idea=chosen;
    const fire=['shot','pass','clear'].includes(chosen.type);
    if(fire){
     const scan=chosen.type==='pass'&&nearest(w,1-p.s,p)[1]>5.5&&aShort(w,p,chosen)?.21:0;
     const delay=.21+scan+.03*(10-p.control)+.036*Math.abs(wrap(bearing(chosen.x-p.x,chosen.z-p.z)-p.yaw));
     p.pending={...chosen,at:p.pending?.type===chosen.type?w.t+Math.max(.03,p.pending.at-w.t):w.t+delay};
    }else p.pending=null;
   }
   p.next=w.t+.10+.09*w.rand()
 }
 const a=p.idea,r=gap(b,p);
 if(p.pending){
   p.faceUntil=w.t+.1;p.face=bearing(a.x-p.x,a.z-p.z);
   if(r<.77&&b.y<.35&&w.t>=(p.cushionAt||0)&&len(b.vx,b.vz)>.92&&(len(b.vx-p.vx,b.vz-p.vz)>1||len(p.vx,p.vz)>3.5)&&nearest(w,1-p.s,b)[1]<2&&w.t<p.pending.at){
    // Cushion once, keeping the ball in the runner's braking path.
    b.vx=b.vx*.16+p.vx*0.3;b.vz=b.vz*.16+p.vz*0.3;p.cushionAt=w.t+0.2;p.lastContact=w.t;note(w,'cushion',p)
   }
   // Set the support foot behind the moving ball. If the runner
   // overruns it, brake, turn and step back into range before striking.
   const range=Math.max(.1,gap(b,a)),fx=(a.x-b.x)/range,fz=(a.z-b.z)/range;
   const forward=(b.x-p.x)*fx+(b.z-p.z)*fz;
   const side=(b.x-p.x)*fz-(b.z-p.z)*fx;
   const close=r<1.02;
   const lead=close?.16:.36;
   target(p,b.x+b.vx*lead-.45*fx,b.z+b.vz*lead-.45*fz,close?4.2:8.7,'windup');
   const aligned=forward>.16&&Math.abs(side)<.69&&Math.abs(wrap(bearing(fx,fz)-p.yaw))<.85;
   const canHit=aligned&&r<=.81&&b.y<=.84;
   if(w.t>=p.pending.at&&canHit){
    if(p.pending.type==='pass'&&!stepClear(w,p,p.pending)){
      const f=nearest(w,1-p.s,p)[0];
      p.idea={type:'shield',x:p.x+(p.x-f.x)*1.6,z:p.z+(p.z-f.z)*1.6,pace:2.85};
      p.pending=null;p.next=w.t+.24;p.faceUntil=0;
    }else release(w,p,p.pending)
   }else if(w.t>p.pending.at+.32&&!canHit){p.pending=null;p.next=w.t;p.idea=null}
 }else if(a){
   const v=a.pace||4;
   if(r>=.76)target(p,b.x+b.vx*.58,b.z+b.vz*.58,8.9,'pursue');
   else target(p,a.x,a.z,v,'drive');
   if(r<.76&&w.t>=p.touch&&b.y<.35){
    const speed=len(p.vx,p.vz),dt=.195+.018*speed;
    const scale=1/Math.max(.05,gap(a,p)),ux=(a.x-p.x)*scale,uz=(a.z-p.z)*scale;
    const lead=.55+.022*speed, pace=Math.min(v,speed+.4,topSpeed(p));
    const x=p.x+(p.vx*.78+ux*pace*.22)*dt+ux*lead;
    const z=p.z+(p.vz*.78+uz*pace*.22)*dt+uz*lead;
    const drive=clamp(gap(b,{x,z})/dt+.23,0,9);
    strike(b,x,z,drive);p.lastContact=w.t;p.touch=w.t+dt;
    note(w,'drive',p)
   }
 }else target(p,b.x,b.z,3,'receive')
}
