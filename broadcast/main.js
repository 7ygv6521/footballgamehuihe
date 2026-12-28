import {plan,frame} from './camera.js';
import {createSound} from './sound.js';
import * as T from 'three';
import {stadium,canvas,texture} from './field.js';
import {player} from './players.js';
import {prepare,clamp,mix,smooth} from './timeline.js';
import {reel} from './playlist.js';
import {overlay,controls} from './tv.js';
const $=id=>document.getElementById(id),V=(...a)=>new T.Vector3(...a);
const query=new URLSearchParams(location.search),test=query.has('test');
const faces=document.fonts.load("700 28px Match",reel.map(q=>Object.values(q.squad).join('')).join('')+'海港城海湾联连续播放单段循环定格射门高位侧面身后门后现场转播进球庆祝回放禁区侧面射手身后球门后方中圈开球').catch(()=>{});
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false});
renderer.setSize(1920,1080,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(24,16/9,.065,240);
scene.background=new T.Color(0x9ec9ec);scene.fog=new T.FogExp2(0xc5d5df,.00445);
$('stage').prepend(renderer.domElement);
const sun=new T.DirectionalLight(0xffebce,2.16);sun.position.set(82,44,58);scene.add(sun,sun.target);
sun.target.position.set(62,0,34);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-33,right:33,top:28,bottom:-28,near:1,far:124});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.018;sun.shadow.bias=-.00015;sun.shadow.radius=1.7;
scene.add(new T.HemisphereLight(0xe4f3ff,0x9baf8b,1.61));
const rim=new T.DirectionalLight(0xfff5de,1);rim.position.set(-8,6,-5);scene.add(rim);
const animate=stadium(scene);
function football(){
 // Truncate the twelve corners of an icosahedron into true pentagonal panels.
 const ico=new T.IcosahedronGeometry(1,0).attributes.position;
 const vertices=[],facets=[],panels=[],hexagons=[];
 for(let j=0;j<ico.count;j++){
  const v=V().fromBufferAttribute(ico,j);let index=vertices.findIndex(q=>q.distanceToSquared(v)<.00001);
  if(index<0){index=vertices.push(v)-1;panels.push(new Set())}
  facets.push(index)
 }
 const corner=(a,b)=>vertices[a].clone().lerp(vertices[b],1/3).normalize();
 for(let j=0;j<facets.length;j+=3){
  const h=[];
  for(let k=0;k<3;k++){
   const a=facets[j+k],b=facets[j+(k+1)%3];
   panels[a].add(b);panels[b].add(a);
   h.push(corner(a,b),corner(b,a))
  }
  hexagons.push(h)
 }
 const pts=[],ns=[],cols=[];
 function patch(edge,hub,base){
   const rgb=new T.Color(base);
   function vert(v){
    const z=v.clone().normalize();ns.push(...z.toArray());
    pts.push(...z.multiplyScalar(.112).toArray());cols.push(rgb.r,rgb.g,rgb.b)
   }
   function tri(a,b,c,depth){
    if(depth===0){vert(a);vert(b);vert(c);return}
    const m=a.clone().lerp(b,.5),n=b.clone().lerp(c,.5),o=c.clone().lerp(a,.5);
    tri(a,m,o,depth-1);tri(m,b,n,depth-1);tri(o,n,c,depth-1);tri(m,n,o,depth-1)
   }
   for(let j=0;j<edge.length;j++){
    let a=edge[j].clone().lerp(hub,.011),b=edge[(j+1)%edge.length].clone().lerp(hub,.011);
    tri(hub,a,b,2)
   }
 }
 panels.forEach((s,i)=>{
  const n=vertices[i],east=V(0,1,0).cross(n).normalize(),north=n.clone().cross(east);
  const angle=v=>Math.atan2(north.dot(v),east.dot(v));
  const edge=Array.from(s,j=>corner(i,j)).sort((a,b)=>angle(a)-angle(b));
  patch(edge,n,0x101929)
 });
 for(let h of hexagons)patch(h,h.reduce((a,b)=>a.add(b),V()).normalize(),0xfffef8);
 const g=new T.BufferGeometry();
 for(let [k,a] of [['position',pts],['normal',ns],['color',cols]])g.setAttribute(k,new T.Float32BufferAttribute(a,3));
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.52}));
 m.add(new T.Mesh(new T.SphereGeometry(.111,24,16),new T.MeshBasicMaterial({color:0x8e959d})));
 m.castShadow=true;scene.add(m);return m
}
const ball=football();
const c=canvas(64,64),g=c.getContext('2d'),grad=g.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'rgba(4,15,9,.69)');grad.addColorStop(.32,'rgba(4,16,10,.34)');grad.addColorStop(1,'rgba(4,15,9,0)');g.fillStyle=grad;g.fillRect(0,0,64,64);
const shadow=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false}),23);
shadow.frustumCulled=false;scene.add(shadow);
const dummy=new T.Object3D();dummy.rotation.x=-Math.PI/2;
function patch(i,x,z,s){dummy.position.set(x,.015,z);dummy.scale.set(s,s*.75,1);dummy.updateMatrix();shadow.setMatrixAt(i,dummy.matrix)}
// The broadcast head follows a symmetric time filter, independent of frame rate and scrubbing.
const roster=new Map();
let track,spins,pending;
function* build(index){
 const clip=yield* prepare(reel[index]);
 const track=[],spins=[];
 const rotation=new T.Quaternion();
 for(let i=0;i<=Math.ceil(clip.stop*60)+3;i++){
  if((i&31)===0)yield;
  const b=clip.sample(i/60).ball,last=track.at(-1);
  if(i===Math.round(clip.restartTime*60))rotation.identity();
  else if(last){
   const dx=b[0]-last[0],dz=b[2]-last[1],s=Math.hypot(dx,dz);
   if(s>.00001)rotation.premultiply(new T.Quaternion().setFromAxisAngle(V(dz,0,-dx).normalize(),Math.min(.64,s/.112)*(b[1]>.31?.63:1)))
  }
  spins.push(rotation.clone());track.push([b[0],b[2]])
 }

 const shooter=clip.sample(clip.shotTime).p[clip.hero];
 clip.offset=(105-shooter.x>10&&Math.abs(shooter.z-clip.goalPoint[2])<1)?-5:5;
 yield;
 plan(clip,track);
 return {clip,track,spins}
}
function take(job){
 if(!job.ready){
  let step;do step=job.source.next();while(!step.done);
  job.ready=step.value
 }
 return job.ready
}
function warm(index){
 const job=pending={index,source:build(index)};
 // Keep just the next run, and invalidate outstanding callbacks on a manual skip.
 const queue=()=>globalThis.requestIdleCallback?requestIdleCallback(work,{timeout:90}):setTimeout(work,17);
 function work(idle){
  if(job!==pending||job.ready)return;
  const deadline=performance.now()+2.8;
  do{
   const q=job.source.next();
   if(q.done){
    job.ready=q.value;
    if(query.has('probe'))$('stage').dataset.ready=index;
    return
   }
  }while(performance.now()<deadline&&(!idle||idle.timeRemaining()>.8));
  queue()
 }
 queue()
}
const audio=createSound();
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.suspend()});
const state={audio,at:0,paused:test,speed:1,index:0,cycle:!query.has('loop')};
let ui,players;
function select(index){
 audio.suspend();
 if(query.has('probe'))$('stage').dataset.cache=pending?.index===index&&pending.ready?'hit':'cold';
 const data=take(pending?.index===index?pending:{source:build(index)});
 pending=null;
 const clip=state.clip=data.clip;track=data.track;spins=data.spins;
 if(!test&&reel.length>1)warm((index+1)%reel.length);

 // Each clip has one immutable light rig, including during reverse and slow motion.
 const evening=[1,4].includes(index),gold=[3,5].includes(index);
 scene.background.setHex(evening?0x192e54:gold?0xfcc89d:0x9ec9ec);
 scene.fog.color.setHex(evening?0x849bb6:gold?0xf4d6bd:0xc5d5df);
 scene.fog.density=evening?.0039:.0044;
 sun.color.setHex(evening?0xf2f8ff:gold?0xffd4a0:0xffebce);
 sun.intensity=evening?1.92:gold?2.52:2.16;
 rim.color.setHex(evening?0xc1d8ff:gold?0xffedd6:0xfff5de);
 rim.intensity=evening?1.59:.98;
 clip.sun=evening?V(-25,51,18):gold?V(41,26,12):V(30,41,17);
 state.at=0;state.index=index;
 for(const item of roster.values())item.root.visible=false;
 players=clip.ids.map(n=>{
  if(!roster.has(n))roster.set(n,player(n,scene));
  const unit=roster.get(n);unit.root.visible=true;return unit
 });
 const url=new URL(location.href);url.searchParams.set('clip',index+1);
 history.replaceState(null,'',url);state.refresh?.();
}
// Depth-aware portrait lens for the live celebration only.
const rt=new T.WebGLRenderTarget(1920,1080,{samples:2,depthTexture:new T.DepthTexture(1920,1080)});
const quad=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
const lens=new T.ShaderMaterial({uniforms:{rgb:{value:rt.texture},dep:{value:rt.depthTexture},focus:{value:4}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 v;uniform sampler2D rgb,dep;uniform float focus;
 void main(){
 float z=texture2D(dep,v).x;
 float d=.065*240./(240.-z*(240.-.065));
 vec3 src=texture2D(rgb,v).rgb;
 float coc=smoothstep(.48,6.,d-focus);
 if(coc>0.01){
  vec3 col=src;float w=1.;
  for(int i=0;i<22;i++){
   float j=float(i)+.5;
   vec2 u=v+vec2(cos(j*2.4),sin(j*2.4))*sqrt(j)*3.15*coc/vec2(1920.,1080.);
   if(texture2D(dep,u).x>z-.003){col+=texture2D(rgb,u).rgb;w+=1.;}
  }
  src=col/w;
 }
 gl_FragColor=vec4(src,1.);
 #include <colorspace_fragment>
 }`});
quad.add(new T.Mesh(new T.PlaneGeometry(2,2),lens));
if(test)scene.traverse(o=>{const arr=o.geometry?.attributes.position?.array;if(arr?.some(v=>!Number.isFinite(v)))console.error('invalid',o.type,o.geometry.type,arr.length,arr.findIndex(v=>!Number.isFinite(v)))});

const frustum=new T.Frustum(),bound=new T.Sphere(V(),3.6),pv=new T.Matrix4();
function render(){
 const f=state.clip.moment(state.at),t=f.t;const {goalTime,goalPoint,goal,restartTime}=state.clip;
 const lensDistance=frame(f,cam,sun,track);
 frustum.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 const light=f.clip.sun;
 players.forEach(({pose,id,root},i)=>{
  const p=f.p[id];
  // Retain invisible shadow casters near the edge, including low evening light.
  bound.center.set(p.x,1,p.z);
  root.visible=frustum.intersectsSphere(bound);
  if(!root.visible){
   bound.center.set(p.x-2.25*light.x/light.y,0,p.z-2.25*light.z/light.y);
   root.visible=frustum.intersectsSphere(bound)
  }
  if(root.visible)pose(p,t);
  patch(i,p.x,p.z,1.3)
 });
 ball.position.set(...f.ball);
 const sub=t*60,j=Math.floor(sub);ball.quaternion.slerpQuaternions(spins[j],spins[j+1],sub-j);
 patch(22,f.ball[0],f.ball[2],.49+.16*Math.min(2,f.ball[1]));shadow.instanceMatrix.needsUpdate=true;
 animate(t,!goal||t>=restartTime?-1:t-goalTime-.102,goalPoint);
 const close=f.index===1;
 if(close)renderer.setRenderTarget(rt);
 renderer.render(scene,cam);
 if(close){renderer.setRenderTarget(null);lens.uniforms.focus.value=lensDistance;renderer.render(quad,ortho)}
 const a=f.p[f.focus],pt=V(a.x,2.17,a.z).project(cam);
 audio.update(f,state.paused,state.speed);
 overlay(f,[(pt.x+1)*960,(1-pt.y)*540]);ui?.(f);
 $('waiting').hidden=true;
 return f
}
await faces;
$('stage').classList.add('loaded');
select(clamp((Number(query.get('clip'))|0)-1,0,reel.length-1));ui=controls(state,render,reel,select);render();
// Keep overlay and coordinates in 1080p. Adapt only the 3D buffer on slow GPUs.
let before=performance.now(),acc=0,count=0,low=0,high=0,level=0;
function budget(d){
 if(query.has('fixed'))return;
 acc+=d;count++;
 if(count<18)return;
 const avg=acc/count;acc=0;count=0;
 low=avg>.037?low+1:0;high=avg<.019?high+1:0;
 const next=low>=2?Math.min(2,level+1):high>=5?Math.max(0,level-1):level;
 if(next===level)return;
 high=low=0;level=next;
 const w=[1920,1600,1280][level];renderer.setSize(w,w*9/16,false);rt.setSize(w,w*9/16)
}
function loop(now){
 const d=(now-before)/1000;before=now;
 if(!state.paused&&!document.hidden){budget(d);state.at+=Math.min(d,.11)*state.speed;if(state.at>=state.clip.duration){if(state.cycle)select((state.index+1)%reel.length);else state.at=0}render()}
 requestAnimationFrame(loop)
}
if(!test)requestAnimationFrame(loop);
if(test)window.lab={
 get index(){return state.index},
 get frame(){const f=state.clip.moment(state.at);return [f.index,f.t,...f.ball,...state.clip.ids.flatMap(n=>[f.p[n].x,f.p[n].z,f.p[n].yaw,f.p[n].phase])]},
 get count(){return reel.length},
 get info(){const {title,goalTime,shotTime,goal,hero,keeper,chapters,duration}=state.clip;return {title,goalTime,shotTime,goal,hero,keeper,chapters,duration,parry:state.clip.parry,header:state.clip.header,seed:state.clip.seed}},
 choose(i){select(i);render()},
 seek(t){state.at=t;const f=render();return [f.ball,f.p]},
 audit(){
  const {sample,moment,duration,goalTime,shotTime,keeper,hits,traps,chapters}=state.clip;
  const heads=[],contacts=[],errors=[],handDistances=[],floor=[],pose=(id,t)=>{
   const actor=roster.get(id),f=sample(t);
   actor.pose(f.p[id],t);actor.root.updateMatrixWorld(true);
   return {actor,f,b:V(...f.ball)}
  };
  for(let i=0;i<=150;i++){
   const t=shotTime+i/150*(goalTime+.74-shotTime);
   const {actor,b}=pose(keeper,t);
   for(const arm of actor.arms){
    const hand=arm.hand.localToWorld(V(0,-.083,0));
    floor.push(hand.y);handDistances.push(hand.distanceTo(b));
   }
  }
  for(const h of [...hits,...traps]){
   const {actor,b}=pose(h.id,h.time);
   if(h.header){heads.push(+actor.head.localToWorld(V(0,.14,.096)).distanceTo(b).toFixed(3));continue}
   const foot=actor.legs.find(l=>l.side===(h.side||-1)).foot;
   contacts.push(+foot.localToWorld(V(0,-.024,.061)).distanceTo(b).toFixed(3))
  }
  // Test the render skeleton, not the synthetic contact anchor in the tape.
  const record=reel[state.index],source=record.list.find(e=>e.index===record.shot);
  const block=state.clip.block,recovery=state.clip.recovery;
  const checkTouch=(q,kind)=>{
   if(!q)return null;
   const {actor,b,f}=pose(q.id,q.time),p=f.p[q.id];
   const chest=q.limb==='chest';
   const surface=chest?actor.chest.localToWorld(V(0,.31,.13)):
    actor.legs.find(l=>l.side===q.side).foot.localToWorld(V(0,-.024,.061));
   const ballAt=dt=>V(...sample(q.time+dt).ball);
   const incoming=b.clone().sub(ballAt(-.04)),outgoing=ballAt(.04).sub(b);
   const later=sample(q.time+.16),body=later.p[q.id];
   return {id:q.id,time:q.time,limb:chest?'chest':'foot',gap:surface.distanceTo(b),
    posed:kind==='block'?p.block?.id===q.id:p.trap?.kind==='recovery',
    discontinuity:ballAt(-.0001).distanceTo(ballAt(.0001)),
    turn:incoming.angleTo(outgoing)*180/Math.PI,
    nextFocus:later.focus,nextRange:Math.hypot(body.x-later.ball[0],body.z-later.ball[2])}
  };
  const touch={event:record.shot,outcome:source.outcome,defender:source.lastTouch,next:source.next,
   block:checkTouch(block,'block'),recovery:checkTouch(recovery,'recovery')};
  let identical=0;
  for(let j=0;j<110;j++){
   const from=Math.max(...chapters.filter(c=>[0,2,3,4].includes(c.index)).map(c=>c.from))+.01;
   const t=from+j*(goalTime+.39-from)/110;
   const frames=chapters.filter(c=>[0,2,3,4].includes(c.index)).map(c=>moment(c.start+(t-c.from)/c.rate));
   const coords=f=>[...f.ball,...Object.values(f.p).flatMap(a=>[a.x,a.z,a.yaw,a.phase,a.dive])];
   const ref=coords(frames[0]);
   if(frames.length===4&&frames.every(f=>coords(f).every((q,i)=>Math.abs(q-ref[i])<1e-6)))identical++;
  }
  scene.traverse(o=>{if(o.geometry?.attributes.position?.array.some(v=>!Number.isFinite(v)))errors.push(o.geometry.type)});
  let checked=0;const missing=[],blocked=[];
  const structure=scene.getObjectByName('structure'),ray=new T.Raycaster();
  for(let t=0;t<duration;t+=.05){
   const f=moment(t);frame(f,cam,sun,track);const pt=V(...f.ball).project(cam);
   if(f.index===1)continue;
   const dst=V(...f.ball).sub(cam.position);
   ray.near=cam.near;ray.far=dst.length()-.11;ray.set(cam.position,dst.normalize());
   if(ray.intersectObject(structure,false).length)blocked.push([f.index,f.t.toFixed(2)]);
   checked++;if(Math.abs(pt.x)>1||Math.abs(pt.y)>1||pt.z>=1)missing.push([f.index,f.t.toFixed(2)])
  }
  return {checked,heads,touch,blocked:[blocked.length,blocked[0]],missing:[missing.length,missing[0]],contacts,identical,floor:Math.min(...floor),glove:Math.min(...handDistances),errors,res:[renderer.domElement.width,renderer.domElement.height]}
 }
};