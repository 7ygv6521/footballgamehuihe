import {sampleFootballPose} from '../game/football-actions.js';
import {sampleActionPose} from './atomic-actions.js';

const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const mix=(a,b,t)=>a+(b-a)*t;
const point=(a,b,t)=>({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t)});
const around=(a,control,b,t)=>({
 x:(1-t)**2*a.x+2*(1-t)*t*control.x+t*t*b.x,
 y:(1-t)**2*a.y+2*(1-t)*t*control.y+t*t*b.y,
});
const stand=()=>sampleFootballPose('mark_run',0,{moving:false});

// A rehearsal only: both outcomes and each beat are fixed before sampling.
// Five pitch cells of clearance are illustrative and never change a match cell.
export function sampleRainbowScene(seconds,duration,outcome='kept'){
 const q=clamp(seconds/duration),success=outcome!=='lost';
 // Run past the near side on the ground. A path toward the far side raised the
 // whole projected figure and falsely read as the attacker jumping.
 const origin={x:55,y:34},sidestep={x:61.5,y:35.2},landing={x:73,y:34};
 const defender={x:64,y:34};
 let actor=origin,ball={x:54.5,y:34,z:0},ballOwner='actor';
 let defenderPose=stand(),label='进攻方挑球';

 if(q<.19){
  const u=ease(q/.19);
  // The heel first nudges the ball backward, then it rises toward the arc.
  ball={x:u<.5?mix(55,54.2,ease(u*2)):mix(54.2,55,ease((u-.5)*2)),y:34,z:mix(0,.6,u)};
 }else if(q<.49){
  const u=clamp((q-.19)/.30);
  actor=around(origin,{x:56.5,y:35.8},sidestep,ease(u));
  ball={x:mix(55,64,ease(u)),y:34,z:.6+3.2*Math.sin(u*Math.PI/2)};
  ballOwner='flight';label='高球飞过防守者';
 }else if(success&&q<.81){
  const u=clamp((q-.49)/.32);
  actor=around(sidestep,{x:67.8,y:35.6},{x:72.4,y:34.8},ease(u));
  ball={x:mix(64,landing.x,ease(u)),y:34,z:3.8*Math.cos(u*Math.PI/2)};
  ballOwner='flight';label='球和进攻者从防守者两侧通过';
 }else if(success){
  const u=ease((q-.81)/.19);
  actor=point({x:72.4,y:34.8},{x:75,y:34},u);
  ball={x:mix(73,75.8,u),y:34,z:0};
  label='进攻方触球收下，落地后继续带球';
 }else if(q<.67){
  const u=clamp((q-.49)/.18);
  actor=around(sidestep,{x:64.7,y:35.5},{x:67,y:35.2},ease(u));
  ball={x:64,y:34,z:mix(3.8,3.35,ease(u))};
  defenderPose=sampleFootballPose('header_defend',u);
  ballOwner='defender';label='防守者原地起跳头球解围';
 }else{
  const u=clamp((q-.67)/.33);
  actor=point({x:67,y:35.2},{x:68,y:35.2},ease(u));
  ball={x:mix(64,36.4,ease(u)),y:34,z:3.35*(1-u)+.4*u+1.3*Math.sin(Math.PI*u)};
  ballOwner='flight';label='解围球飞向进攻方身后';
 }

 return {
  actor,defender,ball,ballOwner,label,defenderPose,
  actorPose:sampleActionPose('rainbow',seconds,{duration,contactAt:duration*.19,outcome}),
  target:{x:1,y:.15},
 };
}
