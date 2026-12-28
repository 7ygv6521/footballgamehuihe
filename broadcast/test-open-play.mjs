// Run with node broadcast/test-open-play.mjs
import {PITCH} from '../src/game/config/pitch.default.js';
import {carryLane,compareApproach,pitchDistance,chaseSeconds,meetAt,advanceDefence} from '../src/game/open-play.js';
import {availableLength as length,readShape,planShape,shapeAt} from '../src/game/defence/continuous-shape.js';
const from={x:0,y:0},perf={pitchRate:10};
let tests=[];const check=(flag,label)=>{if(!flag)throw Error(label);tests.push(label)};
for(const deg of [0,30,45,60,90,180,270]){
 const at=m=>({x:PITCH.width*(.5+Math.cos(deg*Math.PI/180)*m/105),y:PITCH.height*(.5+Math.sin(deg*Math.PI/180)*m/68)});
 const t=(m,speed=14)=>chaseSeconds(at(m),at(.49),{playbackSpeed:speed});
 check(compareApproach(pitchDistance(at(5),at(0)),pitchDistance(at(-5),at(0)),{side:0,num:2},{side:0,num:3})<0,'equal distances '+deg);
 check(t(8)-t(5)>.25&&Math.abs(t(8)-t(5)-.253246753)<1e-7,'rotation '+deg);
 check(t(7.9)-t(5)<.25&&t(8,20)<t(5,10),'inside window and faster chaser '+deg);
}
const touch=(p,x,time)=>meetAt(p,{x,y:0},from,time,perf)
check(touch({},.85,.22)&&!touch({},.85,.01),"same-cell physical reach, no instant tackle");
check(!touch({recoverFor:.61},1,.56)&&touch({recoverFor:.61},1,.65),"recovery vs arrival");
check(touch({runHeading:{x:-1,y:0}},4,.55)&&!touch({runHeading:{x:1,y:0}},4,.55),"reverse costs time");
let q={num:2,side:0,x:1,y:0},e={duration:.55,contact:{time:.4},trace:{tackleAllowance:{attempts:[{side:0,num:2,slide:true}]}},initialPositions:new Map([[q,from]])};
advanceDefence(e,[[q]],13);check(Math.abs(q.recoverFor-.74)<.001,"slide debt 0.74");
e.trace={};e.duration=.4;advanceDefence(e,[[q]],14);check(Math.abs(q.recoverFor-.34)<.001,"debt crosses round");
e.result={restart:{}};advanceDefence(e,[[q]],14);check(!q.recoverFor,"restart clears debt");
let walk=p=>length(p,from,1,0,5,0,10);
check(Math.abs(walk({x:4,y:0})-3.19)<.001,"stationary obstruction");
check(walk({x:4,y:0,begin:0,until:1,dest:{x:4,y:5}})===10,"vacated position");
check(walk({x:4,y:-4,begin:0,until:1.6,dest:{x:4,y:4}})<4,"simultaneous crossing");
check(walk({x:4,y:-4,begin:.75,until:2.35,dest:{x:4,y:4}})===10,"same route at different times");
check(walk({x:4,y:-4,begin:0,until:.3,dest:{x:4,y:0}})<4,"early arrival waits");
let seed=29182,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296),over=0,under=0,cl=0;
// Fixed-seed reference check against a 2 ms time step on a 10 m route.
for(let i=0;i<12000;i++){
 const u=rand(),v=u+rand()*2+.1,p={x:rand()*14-2,y:rand()*9-4.5,begin:u,until:v,dest:{x:rand()*14-2,y:rand()*9-4.5}};
 if(Math.hypot(p.x,p.y)<.82)continue;
 const len=walk(p);cl++;
 let hit=10;
 for(let j=0;j<1000;j++){
 const t=.002*j,k=Math.min(1,Math.max(0,(t-u)/(v-u)));
 if(Math.hypot(p.x+(p.dest.x-p.x)*k-5*t,p.y+(p.dest.y-p.y)*k)<.81){hit=5*t;break}
 }
 if(len>hit+.011)over++;if(hit-len>.021)under++;
}

check(over===0&&under===0,'relative-velocity solver vs reference');
console.log('CHECK geometry',cl,over,under,tests);

{
 const carrier={side:0,num:6,x:44,y:19,role:'中场'},back={side:1,num:2,x:73,y:39,role:'中卫'};
 const event={type:'scramble',side:0,start:{x:44,y:19},initialPositions:new Map([[carrier,carrier],[back,back]]),
  v430Confirmed:{tasks:[{id:'1-2',kind:'COVER',target:{x:76,y:40}}]},actor:carrier,responses:[],trace:{movements:[]},result:{}};
 const memory={flow:{jobs:{},side:1,motion:{'1-2':{at:{x:73*105/PITCH.width,y:39*68/PITCH.height},speed:5,vx:4,vy:3}}}};
 readShape(event,[[carrier],[back]],p=>p,memory);
 const duty=event.continuousShape.get('1-2');
 check(duty.task==='reshape'&&duty.entry>0,'ball actor keeps velocity without obsolete target');
}

{
 // Two otherwise identical plays. An attacker waits, then breaks away
 // in opposite directions. No defensive divergence before that break.
 function closeDown(targetY){
  const p={side:0,num:9,x:80,y:40},q={side:1,num:3,x:87,y:40};
  const m={path:[{x:80,y:40},{x:87,y:targetY}],startTime:.32,arrivalTime:1.1};
  const e={side:0,actor:p,type:'carry',start:p,initialPositions:new Map([[p,p],[q,q]]),
   continuousShape:new Map([['1-3',{task:'close',target:{x:74,y:34},pace:.86,delay:.05}]]),
   result:{},responses:[],duration:1.15};
  planShape(e,[[p],[q]],(e,d)=>d===p?m:null,()=>({pitchRate:10}),()=>({col:0,row:0}));
  return e.shapePaths.get('1-3');
 }
 const high=closeDown(47),low=closeDown(33);
 check(pitchDistance(shapeAt(high,.3),shapeAt(low,.3))<.001,'no advance knowledge of a cut');
 check(pitchDistance(shapeAt(high,1),shapeAt(low,1))>1,'defender follows a visible cut');
}

{
 // Two otherwise identical plays. An attacker waits, then breaks away
 // in opposite directions. No defensive divergence before that break.
 function breakAway(targetY){
  const p={side:0,num:9,x:80,y:40},q={side:1,num:3,x:87,y:40};
  const m={path:[{x:80,y:40},{x:87,y:targetY}],startTime:0,arrivalTime:1.1,segments:[{startTime:0,seconds:.4,path:[p,{x:81,y:40}]},{startTime:.4,seconds:.7,path:[{x:81,y:40},{x:87,y:targetY}]}]};
  const e={side:0,actor:p,type:'pass',start:p,initialPositions:new Map([[p,p],[q,q]]),
   continuousShape:new Map([['1-3',{task:'mark',mark:'0-9',target:{x:74,y:34},pace:.86,delay:.05}]]),
   result:{},responses:[],duration:1.15};
  planShape(e,[[p],[q]],(e,d)=>d===p?m:null,()=>({pitchRate:10}),()=>({col:0,row:0}));
  return e.shapePaths.get('1-3');
 }
 const high=breakAway(47),low=breakAway(33);
 check(pitchDistance(shapeAt(high,.39),shapeAt(low,.39))<.001,'two-leg receiver hides pass scatter until visible');
 check(pitchDistance(shapeAt(high,1),shapeAt(low,1))>1,'defender follows a visible cut');
}

{
 const a={side:0,num:9,x:42,y:36},b={side:1,num:2,x:45,y:36},aim={x:50,y:37.3};
 const e={initialPositions:new Map([[a,a],[b,b]]),result:{moveIntent:'advance'}};
 const run=(teams,memory)=>carryLane(e,teams,a,a,aim,{pitchRate:10},.8,memory);
 const open=run([[a],[]]),still=run([[a],[b]]),moving=run([[a],[b]],{'1-2':{vx:0,vy:-7,speed:7,at:{x:b.x*105/PITCH.width,y:b.y*68/PITCH.height}}});
 check(Math.abs(open.length-8)<1e-6&&open.point.y>36.1,'off-axis carry from feet');
 check(moving.length>still.length||Math.abs(moving.turn)<Math.abs(still.turn),'moving obstacle leaves the channel');
}