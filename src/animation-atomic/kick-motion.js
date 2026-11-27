// One footless head-and-torso kick performance for the animation lab.
// Passing, crossing and lofted passing share the same body motion. The already
// decided ball route is supplied by each scene; this sampler never judges it.
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const mix=(a,b,u)=>a+(b-a)*u;
const CURVES={
 pass:[
  [0,{lean:2,lift:-.02,head:-.05,width:1}],
  [.24,{lean:3,lift:-.08,head:-.07,width:.90}],
  [.40,{lean:-11,shift:-.10,lift:-.12,head:-.12,width:.78}],
  [.45,{lean:14,shift:.17,lift:-.08,head:.02,width:.88}],
  [.61,{lean:15,shift:.16,lift:-.04,head:.06,width:.94}],
  [.78,{lean:7,shift:.07,lift:-.02,head:.01,width:1}],
  [1,{lean:2,lift:-.02,width:1}],
 ],
 shoot:[
  [0,{lean:3,lift:-.03,head:-.05,width:1}],
  [.22,{lean:2,lift:-.10,head:-.08,width:.91}],
  [.40,{lean:-17,shift:-.17,lift:-.16,head:-.15,width:.77}],
  [.45,{lean:21,shift:.24,lift:-.10,head:.01,width:.92}],
  [.60,{lean:25,shift:.25,lift:-.03,head:.06,width:1.02}],
  [.79,{lean:9,shift:.09,lift:-.04,head:.02,width:1}],
  [1,{lean:3,lift:-.03,width:1}],
 ],
};
export function sampleKickMotion(time,{contact,end,kind='pass',windup,volley=false}){
 const first=Math.max(0,contact-(windup??(kind==='pass'?.38:.52)));
 const phase=time<first?0:time<contact?.45*clamp((time-first)/Math.max(.001,contact-first)):.45+.55*clamp((time-contact)/Math.max(.001,end-contact));
 const keys=CURVES[kind],i=Math.max(0,keys.findIndex(k=>k[0]>=phase)),a=keys[Math.max(0,i-1)],b=keys[i]||keys.at(-1),u=a===b?0:ease((phase-a[0])/(b[0]-a[0]));
 const p={};for(const k of ['lean','shift','lift','head','width'])p[k]=mix(a[1][k]||0,b[1][k]||0,u);
 if(volley){p.lift+=.08*Math.sin(Math.PI*clamp(phase/.7));p.lean-=3;}
 // Both renderers use the same sampled body; the legacy fields are aliases.
 return {...p,lag:0,sway:0,slideFoot:0,squash:[1,1],shiftX:p.shift,shiftY:p.lift,headX:p.head,kick:true};
}

// A short footless swing trace makes the exact contact visible at pitch scale.
// It is presentation only and is anchored to the ball's preselected point.
export function sampleKickCue(time,{contact,point,kind='pass'}){
 const interval=kind==='shoot'?.075:.065,weight=1-Math.abs(time-contact)/interval;
 return weight>0?{point,weight:weight*weight,kind}:null;
}
