// Fixed rehearsal marks, in torso radii. Translate the whole figure before solving the elbows.
export const variants={
 catch:{dir:-1,travel:11.8,jump:1.2,tilt:66,mode:'save'},
 parry:{dir:1,travel:13.1,jump:2.3,tilt:77,mode:'punch'},
 fist:{dir:-1,travel:12.2,jump:4.8,tilt:43,mode:'fist'}
};
export const impact=.84,duration=1.76;
const clamp=x=>Math.max(0,Math.min(1,x));
const u=(t,a,b)=>clamp((t-a)/(b-a));
const ease=n=>n*n*(3-2*n);
const step=(t,a,b)=>ease(u(t,a,b));
const mix=(a,b,q)=>a+(b-a)*q;
function body(v,t){
 const dir=v.dir,air=u(t,.22,1.16);
 const prep=step(t,.06,.21)*(1-step(t,.21,.35));
 const lean=step(t,.22,.74)*(1-step(t,1.11,1.67));
 const x=dir*(-.28*prep+v.travel*ease(air));
 // The pelvis drops on landing; the stance recovers on the far side of the dive.
 const settle=step(t,.91,1.12)*(1-step(t,1.17,1.64));
 return {x,y:.36*prep-v.jump*Math.sin(Math.PI*air)+.48*settle,
  angle:dir*(v.tilt*lean-6*prep)*Math.PI/180};
}
function grip(v,b){
 const sin=Math.sin(b.angle),cos=Math.cos(b.angle),side=v.dir;
 const single=v.mode!=='save',sx=single?.66*side:0;
 const shoulder={x:b.x+sx*cos+1.68*sin,y:b.y+sx*sin-1.68*cos};
 if(!single)return {x:shoulder.x+side*.54,y:shoulder.y+.56};
 const rise=v.mode==='fist'?-.70:-.22;
 return {x:shoulder.x+side*2.16*Math.sqrt(1-rise*rise),y:shoulder.y+2.16*rise};
}
export function diveFrame(key,t){
 const v=variants[key],b=body(v,t),touch=grip(v,body(v,impact)),hold=grip(v,b);
 const single=v.mode!=='save',fist=v.mode==='fist';
 const extend=step(t,fist?.65:.56,impact);
 const reach=extend*(single?1-step(t,impact+.075,1.23):1);
 const flight=u(t,.02,impact);
 const origin={x:-v.dir*(fist?10:8),y:fist?-3:5.5};
 let ball;
 if(t<=impact){
  ball={x:mix(origin.x,touch.x,flight),y:mix(origin.y,touch.y,flight)-(fist?5.7:.85)*4*flight*(1-flight)};
 }else if(!single){ball=hold;}
 else{
  const q=u(t,impact,duration);
  ball={x:touch.x+v.dir*(fist?11:12)*q,y:touch.y+(fist?2:5.8)*q-(fist?7.2:2.2)*4*q*(1-q)};
 }
 return {body:b,ball,target:hold,dir:v.dir,mode:v.mode,reach};
}
