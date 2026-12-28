import {squad} from './roster.mjs';
// One physical clock, metres and seconds. X runs goal to goal, Z touchline to touchline.
export const DT=.02, R=.112, PI=Math.PI;
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
// Cross-runtime math for simulation ONLY. Browser Math.sin/atan2 and
// Node versions may differ in their last bits. Use identical elementary
// operations for the small interval polynomial expansions on every host.
export function angle(x){
 let a=x%(2*PI);return a>PI?a-2*PI:a< -PI?a+2*PI:a
}
export function sine(x){
 let t=angle(x);
 if(t>PI/2)t=PI-t;else if(t< -PI/2)t=-PI-t;
 const q=t*t;
 return t*(1-q*(1-q*(1-q*(1-q*(1-q*(1-q*(1-q*(1-q*(1-q*(1-q*1/420)/342)/272)/210)/156)/110)/72)/42)/20)/6)
}
export function cosine(x){return sine(x+PI/2)}
export function bearing(y,x){
 if(y===0)return x<0?PI:0;
 if(x===0)return y<0?-PI/2:PI/2;
 const a=Math.abs(x),b=Math.abs(y),swap=b>a;
 let t=swap?a/b:b/a;
 const fold=t>.414213562373095;
 if(fold)t=(t-1)/(t+1);
 const q=t*t;
 let v=t*(1/1-q*(1/3-q*(1/5-q*(1/7-q*(1/9-q*(1/11-q*(1/13-q*(1/15-q*(1/17-q*(1/19-q*(1/21-q*(1/23-q*(1/25-q*(1/27-q*(1/29-q*(1/31-q*(1/33-q*(1/35))))))))))))))))))+(fold?PI/4:0);
 if(swap)v=PI/2-v;
 if(x<0)v=PI-v;
 return y<0?-v:v
}
export const wrap=angle;
export const len=(x,z)=>Math.sqrt(x*x+z*z);
export const gap=(a,b)=>len(a.x-b.x,a.z-b.z);
export const dir=(w,s)=>(s===0?1:-1)*w.orientation;
export const depth=(w,s,x)=>dir(w,s)>0?x:105-x;
export const pos=(w,s,x,z)=>({x:depth(w,s,x),z});
export const target=(p,x,z,v,job)=>{const margin=job==='windup'?-.8:.23;p.tx=clamp(x,margin,105-margin);p.tz=clamp(z,margin,68-margin);p.pace=v;p.job=job};
export function seedStream(seed){
 let a=seed>>>0;return ()=>{a=a+0x6d2b79f5|0;let b=Math.imul(a^a>>>15,1|a);b=b+Math.imul(b^b>>>7,61|b)^b;return ((b^b>>>14)>>>0)/4294967296}
}
export function world(seed=1,options={}){
 const w={t:0,n:0,seed,rand:seedStream(seed),orientation:1,score:[0,0],players:[],teams:[[],[]],by:{},log:[],stats:{},options,
  ball:{x:52.5,z:34,y:R,vx:0,vz:0,vy:0},own:null,last:null,flight:null,phase:'open',half:1};
 const base=[[5,34],[31,8],[29,26],[29,42],[31,60],[38,34],[41,18],[41,50],[49,7],[49,34],[49,61]];
 for(const r of squad){
   const s=r.side,i=r.num-1;if(i>=11)continue;
   const [x,z]=base[i],id=s*100+r.num;
   const [run,carry,stamina,pass,control,dribble,shoot,press,strength,mental,head,keep]=r.attributes.map(n=>clamp(n+(s?-1:1)*(options.delta||0),1,10));
   const p={id,s,i,name:r.name,entity:r.entityId,pref:r.preferences,foot:r.foot==='左脚'?1:-1,
    run,carry,stamina,pass,control,dribble,shoot,press,strength,mental,head,keep,energy:1,
    x:s?105-x:x,z:s?68-z:z,yaw:s?-PI/2:PI/2,vx:0,vz:0,pace:0,job:'hold',stride:0,
    next:w.rand()*.24,lock:0,ready:0,since:-10,skill:0,out:false,book:0};
   target(p,p.x,p.z,0,'hold');w.by[id]=p;w.players.push(p);w.teams[s].push(p)
 }
 return w
}
export function note(w,type,p,info={}){
 const a={t:w.t,type,id:p?.id||0,x:w.ball.x,z:w.ball.z,y:w.ball.y,...info};
 w.log.push(a);w.stats[type]=(w.stats[type]||0)+1;return a
}
export function strike(b,x,z,speed,loft=0){
 const g=Math.max(1e-7,len(x-b.x,z-b.z));b.vx=speed*(x-b.x)/g;b.vz=speed*(z-b.z)/g;b.vy=loft
}
export function roll(b,h=DT){
 const air=b.y>R+.00001||b.vy>0;
 const v=len(b.vx,b.vz),drag=air?.064*v:1.32+.067*v;
 const m=v>0?Math.max(0,1-h*drag/v):0;
 b.x+=b.vx*h*(1+m)*.5;b.z+=b.vz*h*(1+m)*.5;b.vx*=m;b.vz*=m;
 if(air){
  b.y+=h*(b.vy-4.905*h);b.vy-=9.81*h;
  if(b.y<=R){b.y=R;b.vy=b.vy< -1.4?-b.vy*.46:0;b.vx*=.83;b.vz*=.83}
 }else{b.y=R;b.vy=0}
}
export function topSpeed(p){return (6.06+p.run*.29)*(.72+.28*Math.min(1,p.energy*1.65))}
export function advance(w){
 w.t=(++w.n)*DT;
 for(const p of w.players){
  if(p.out)continue;
  const dx=p.tx-p.x,dz=p.tz-p.z,r=len(dx,dz),speed=len(p.vx,p.vz);
  const top=topSpeed(p);
  const want=Math.min(p.pace,top,Math.sqrt(Math.max(0,r-.04)*14.2),r*5);
  const scale=want/Math.max(.01,r);
  let ax=dx*scale-p.vx,az=dz*scale-p.vz;
  const brake=ax*p.vx+az*p.vz<0;
  const t=Math.min(1,(brake?9.4:4.8+p.run*.32)*DT/Math.max(.00001,len(ax,az)));
  p.vx+=t*ax;p.vz+=t*az;
  let yaw=speed>.75?bearing(p.vx,p.vz):r>.7&&want>.2?bearing(dx,dz):bearing(w.ball.x-p.x,w.ball.z-p.z);
  if(p.faceUntil>w.t)yaw=p.face;
  p.yaw+=clamp(wrap(yaw-p.yaw),-DT*(7.6-speed*.34),DT*(7.6-speed*.34));
  p.x+=p.vx*DT;p.z+=p.vz*DT;
  p.stride+=DT*speed/(1.38+2.55*clamp(speed/6.8));
  if(w.phase==='open')p.distance=(p.distance||0)+DT*speed;
  if(w.phase==='open')p.energy=clamp(p.energy+DT*(.000038-.000017*speed*speed*(1.5-.082*p.stamina)),0,1)
 }
 // Contact pairs respond to local separation, never to a reserved destination.
 const a=w.players;
 for(let j=1;j<a.length;j++){
  const p=a[j];if(p.out)continue;
  for(let k=0;k<j;k++){
   const q=a[k],x=p.x-q.x,z=p.z-q.z;
   if(q.out||Math.abs(x)>.64||Math.abs(z)>.64)continue;
   const d=len(x,z);if(d>=.64)continue;
   const nx=d?x/d:1,nz=d?z/d:0,g=(.64-d)*.5;
   p.x+=g*nx;p.z+=g*nz;q.x-=g*nx;q.z-=g*nz;
   const u=Math.min(0,(p.vx-q.vx)*nx+(p.vz-q.vz)*nz)*.53;
   p.vx-=nx*u;p.vz-=nz*u;q.vx+=nx*u;q.vz+=nz*u
  }
 }
 for(const p of a){
  const v=len(p.vx,p.vz),limit=topSpeed(p);
  if(v>limit){p.vx*=limit/v;p.vz*=limit/v}
  // The ball must fully cross the line. The player can step beyond it.
  if(p.x< -1||p.x>106){p.x=clamp(p.x,-1,106);p.vx=0}
  if(p.z< -1||p.z>69){p.z=clamp(p.z,-1,69);p.vz=0}
 }
}
