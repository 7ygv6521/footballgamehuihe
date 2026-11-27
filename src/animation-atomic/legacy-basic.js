// Animation lab adapter for the approved 1–8 preview. It reads the original
// samplers without importing any match runtime. The review trims idle tails.
import {sample as legacySample,SPECS,POSES} from '../../public/animation-v4/legacy-actions.js';
import {FIGURE_RADIUS,drawTorsoAndHead} from './player-figure.js';
import {PRESS_DURATION,samplePressScene} from './press-scene.js';
import {sampleKickMotion,sampleKickCue} from './kick-motion.js';
import {face,turn} from './facing.js';

const map={carry:'carry',run:'run',pass:'pass',receive:'receive',shoot:'shoot',feint:'dodge'};
const starts={carry:38.5,run:38.5,pass:27,receive:27,shoot:77,feint:38.5};
const limit=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=limit(x);return x*x*(3-2*x);};
const blend=(a,b,q)=>a+(b-a)*smooth(q);

// Stop the replay soon after the action, before the old preview's long hold.
const reviewDurations={carry:2.2,run:2.16,pass:2.25,receive:2.7,shoot:2.04,feint:3.04};
export function legacyDuration(action){return action==='press' ? PRESS_DURATION : action==='tackle' ? .96 : reviewDurations[action]||SPECS[map[action]]?.cycle;}

function contactFrame(action,time,outcome='kept'){
 // Matches compactContactScene in public/animation-v4/preview.js: contact at
 // .28 seconds, action complete at .60, then hold before replay.
 const t=Math.min(time,.6),contact=.28,buffer=contact,retained=action==='press';
 const origins=[{x:1.55,y:0},{x:-7,y:0}],anchors=[{x:1.55,y:0},{x:-1.55,y:0}];
 const ends=[retained?{x:7,y:0}:origins[0],retained?origins[1]:{x:7,y:0}];
 const winner=retained?0:1,actors=[];
 const point=(a,b,q)=>({x:blend(a.x,b.x,q),y:blend(a.y,b.y,q)});
 for(let i=0;i<2;i++){
  const root=t<contact?point(origins[i],anchors[i],t/contact):i===winner?point(anchors[i],ends[i],(t-contact)/(.6-contact)):point(anchors[i],ends[i],(t-contact)/(.6-contact));
  actors.push({x:54+root.x,y:34+root.y,pose:t<contact?'runLow':i===winner?t<contact+.09?'touch':t<.6?'sprintLow':'collect':t<.6?'brake':'stand',dir:i===0?-1:1,num:i===0?'9':'4',color:i===0?'#1e6fff':'#e53935'});
 }
 let ball=t<contact?{x:54,y:34,z:0}:{x:54+7*(1-(1-limit((t-contact)/(.6-contact)))**2),y:34,z:0};
 if(action==='tackle'&&outcome!=='kept'){
  const u=limit((t-contact)/(.6-contact));
  actors[0].x=55.55+(outcome==='miss'?6:.45)*blend(0,1,u);actors[0].pose=t<contact?'runLow':outcome==='miss'?'sprintLow':'brake';
  actors[1].x=52.45-1.1*blend(0,1,u);actors[1].pose=t<contact?'runLow':outcome==='loose'?'brake':'whiff';
  ball=t<contact?{x:54,y:34,z:0}:outcome==='loose'?{x:54-5*u,y:34-4*u,z:0}:{x:54+7*u,y:34,z:0};
  const blue=outcome==='miss'?turn(time,-1,1,.28,.62):-1,red=outcome==='loose'?turn(time,1,-1,.29,.62):1;
  actors[0].pose=face(POSES[actors[0].pose]||POSES.stand,blue);
  actors[1].pose=face(POSES[actors[1].pose]||POSES.stand,red);
 }
 return {actors,ball,label:t<contact?'快速靠近 · 球仍在原位':retained?'逼抢未夺球 · 控球人带离':outcome==='loose'?'抢断捅球 · 球弹到空格':outcome==='miss'?'主动抢断失败 · 原人带离':'抢断成功 · 夺球者带离',legacy:true};
}

export function sampleLegacyBasic(action,time,outcome='kept'){
 if(action==='press')return samplePressScene(time);
 if(action==='tackle')return contactFrame(action,time,outcome);
 const source=map[action],f=legacySample(source,time),start=starts[action];
 const actors=f.actors.map(a=>({x:start+a.x*1.7027,y:34+(a.y||0)*1.7,pose:a.pose,dir:a.dir||1,num:a.num,color:a.color}));
 let ball=f.ball===undefined?null:{x:start+f.ball*1.7027,y:34+(f.ballY||0)*1.7,z:f.ballHeight||0};
 let kickCue=null;
 if(action==='carry'&&ball&&time>.48&&time<1.84){const touch=(time-.48)/1.36*3,between=touch-Math.floor(touch);ball.x+=.48*Math.sin(Math.PI*between);}
 if(action==='receive'&&actors[0]){
  const a=actors[0],u=limit((time-1.62)/.42),arc=Math.sin(Math.PI*u),body=turn(time,-1,1,1.65,2.12),head=turn(time,-1,1,1.61,2.07);
  a.x+=.55*arc;a.y+=.72*arc;if(ball&&time>=1.62&&time<=2.04)ball.y+=.40*arc;
  a.pose=face(typeof a.pose==='object'?a.pose:POSES[a.pose]||POSES.stand,body,head);
 }
 if(action==='pass'){
  const sender=actors[0],receiver=actors[1];sender.pose=sampleKickMotion(time,{contact:.9,end:1.65,kind:'pass'});
  const releaseX=sender.x+.9,receiveX=receiver.x-.9;
  if(time<.9)ball={x:releaseX,y:34,z:0};
  else if(time<1.7)ball={x:releaseX+(receiveX-releaseX)*limit((time-.9)/.8),y:34,z:0};
  else ball={x:blend(receiveX,receiver.x-.5,(time-1.7)/.22),y:34,z:0};
  kickCue=sampleKickCue(time,{contact:.9,point:{x:releaseX,y:34,z:0}});
  if(outcome==='intercepted'){
   const contact=1.30,u=limit((time-.9)/(contact-.9));
   actors.push({x:releaseX+(receiveX-releaseX)*.50,y:34,pose:time<contact?'receiveReady':time<1.5?'intercept':'collect',dir:-1,num:'4',color:'#e53935'});
   ball=time<.9?{x:releaseX,y:34,z:0}:time<contact?{x:releaseX+(receiveX-releaseX)*.50*u,y:34,z:0}:{x:releaseX+(receiveX-releaseX)*.50-2.5*smooth((time-contact)/.5),y:34+3*smooth((time-contact)/.5),z:0};
  }else if(outcome==='misplaced'&&time>=.9){
   const u=limit((time-.9)/.8);ball={x:releaseX+(receiveX-releaseX)*u,y:34+5*u,z:0};
  }
 }
 if(action==='shoot'){
  actors[0].pose=sampleKickMotion(time,{contact:1,end:1.73,kind:'shoot'});
  const kickPoint=start+.9,arrival=1.49,u=limit((time-1)/.49),endX=start+15.9*1.7027;
  ball=time<1?{x:kickPoint,y:34,z:0}:time<arrival?{x:kickPoint+(endX-kickPoint)*u,y:outcome==='wide'?34-17*u:34,z:.8*Math.sin(u*Math.PI)}:outcome==='wide'?{x:endX,y:17,z:0}:{x:104.07+1.35*smooth((time-arrival)/.18),y:34,z:0};
  kickCue=sampleKickCue(time,{contact:1,point:{x:kickPoint,y:34,z:0},kind:'shoot'});
  if(outcome==='high'){
   const u=limit((time-1)/.49);ball=time<1?{x:kickPoint,y:34,z:0}:{x:kickPoint+(endX-kickPoint)*u,y:34,z:4.6*u};
  }else if(outcome==='saved'){
   const stop=98.8,u=limit((time-1)/.49);actors.push({x:100,y:34,pose:{...POSES.keeperReady,faceX:-1},dir:-1,num:'1',color:'#f5c518',keeperHands:time<1.2?'open':'save'});
   ball=time<1?{x:kickPoint,y:34,z:0}:time<1.49?{x:kickPoint+(stop-kickPoint)*u,y:34,z:.8*u}:{x:stop,y:34,z:.8};
  }else if(outcome==='blocked'){
   const stop=90,u=limit((time-1)/.28);actors.push({x:stop,y:34,pose:time<1.28?'block':'impact',dir:-1,num:'4',color:'#e53935'});
   ball=time<1?{x:kickPoint,y:34,z:0}:time<1.28?{x:kickPoint+(stop-kickPoint)*u,y:34,z:.5*u}:{x:stop-6*limit((time-1.28)/.36),y:34+4*limit((time-1.28)/.36),z:.5};
  }
 }
 return {actors,ball,kickCue,label:action==='run'?'无球跑动':action==='shoot'?({wide:'预置结果：射偏',high:'预置结果：打高',saved:'预置结果：门将扑救',blocked:'预置结果：外场球员封堵',goal:'预置结果：进球'}[outcome]||'预置射门结果'):action==='pass'?({intercepted:'传球被对手拦截',misplaced:'传球偏离预定落点',kept:'地面传球到位'}[outcome]||'预置传球结果'):f.note||'预置比赛结果 · 动画只负责演出',legacy:true};
}

export function drawLegacyFigure(ctx,x,y,r=FIGURE_RADIUS,poseName,dir,num,color,faceScale=1,keeperHands=null){
 const p=typeof poseName==='object'?poseName:POSES[poseName]||POSES.stand,d=dir||1,body=Number.isFinite(p.bodyFaceX)?p.bodyFaceX:d;
 ctx.fillStyle='#072a2488';ctx.beginPath();ctx.ellipse(x,y,r*1.15,r*.39,0,0,Math.PI*2);ctx.fill();
 drawTorsoAndHead(ctx,{pivot:{x,y:y-r*.75-r*(p.shiftY||0)},r,lean:body*(p.lean||0),shiftX:body*r*(p.shiftX||0),headShiftX:d*r*(p.headX||0)*.12,color:color||'#1e6fff',num:num||'9',mirror:body<0,width:1.5*(p.width??1),bodyFacing:body,faceScale,headAngleFactor:p.kick?.12:.45,keeperHands});
}
