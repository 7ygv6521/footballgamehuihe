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
 const shooter=clip.sample(clip.shotTime).p[clip.hero];
 clip.offset=(105-shooter.x>10&&Math.abs(shooter.z-clip.goalPoint[2])<1)?-5:5;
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
// Ease into tracking limits instead of clipping the dolly speed at either end.
function rail(x,lo,hi,r){
 const knee=t=>t<=-r?0:t>=r?t:(t+r)**2/(4*r);
 return lo+knee(x-lo)-knee(x-hi)
}
function focus(t,end){
 let x=0,z=0,w=0;
 for(let k=-31;k<=31;k++){
  const u=clamp(t*60+k,0,end*60-1),j=Math.floor(u),a=32-Math.abs(k);
  x+=mix(track[j][0],track[j+1][0],u-j)*a;z+=mix(track[j][1],track[j+1][1],u-j)*a;w+=a
 }
 return [x/w,z/w]
}
function frame(f){
 const {t,p,index:i,clip}=f;
 const {hero,keeper,view,wing,shotTime,goalTime,restartTime,goalPoint}=clip;
 const a=p[hero],pos=cam.position,look=V(),u=smooth((t-shotTime+.2)/(goalTime-shotTime+.29));
 const z0=goalPoint[2],sign=z0>34?1:-1;
 let fov;
 if(i===0||i===5){
  const [x,z]=focus(t,restartTime),[next]=focus(t+.45,restartTime);
  const push=i===5?0:smooth((x-66)/28);
  let cx=rail(x+(next-x)*.35+1.22,13,95.6,4)+rail((x-68)/9,0,1,.3)*rail((91-x)/10,0,1,.3)*2.5,cz=mix(z,34.4,push*.43*smooth((Math.min(z,68-z)-3)/12));
  if(i===5){cx=52.5;cz=34+clamp((t-restartTime-.52)*.55)*.6*(f.ball[2]-34)}
  const near=rail((cz-34)*view/26,0,1,.1);
  pos.set(cx*.53+24.67,23.6-3.18*push+near*5,34+view*42.7);look.set(cx,.7,cz);
  fov=27.35-3.55*push+near*15;
 }else if(i===1){
  const v=smooth((t-goalTime-1)/4.18);
  pos.set(a.x+2.41+1.66*v,1.45+.16*v,a.z+wing*(4.97-2.72*v));
  look.set(a.x-.25,1.24+.19*v,a.z-.12*wing);fov=25.5-3.25*v;
 }else if(i===2){
  // Across the penalty area, stay on the side with the widest unobstructed angle.
  const range=clamp(105-a.x,8,29),zOffset=(a.z+z0)*.5;
  const side=-sign;
  pos.set(105-range*.82-2.86+u*.72,2.17+range*.054,zOffset+side*(Math.max(15.4,range*.93+6)+Math.abs(z0-a.z)*.52-u*1.8));
  look.set(mix(a.x+range*.27,104.1,u),1.03,mix(a.z,z0,.24+.74*u));fov=33.5;
 }else if(i===3){
  const v=smooth((t-shotTime+1.21)/1.85),r=Math.atan2(105-a.x,z0-a.z);
  const d=10.4-4.3*v;
  pos.set(a.x-d*Math.sin(r)+clip.offset*Math.cos(r),3.25+.38*u,a.z-d*Math.cos(r)-clip.offset*Math.sin(r));
  look.set(mix(a.x,105,.24+.69*u),1.06,mix(a.z,z0,.24+.69*u));fov=30.5;
 }else{
  const v=smooth((t-shotTime+.68)/(goalTime-shotTime+1.38));
  pos.set(110.9,1.72,34+sign*(2.95-.82*v));
  look.set(mix(a.x,103.8,.56+.44*u),mix(1.05,-.17,u),mix(a.z,z0,.67+.33*u));fov=42
 }
 cam.near=i===0||i===5?8:.065;cam.fov=fov;cam.lookAt(look);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 sun.target.position.set(look.x,0,look.z);sun.position.copy(sun.target.position).add(clip.sun);
 return pos.distanceTo(look)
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
 const lensDistance=frame(f);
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
 get info(){const {title,goalTime,shotTime,goal,hero,keeper,chapters,duration}=state.clip;return {title,goalTime,shotTime,goal,hero,keeper,chapters,duration}},
 choose(i){select(i);render()},
 seek(t){state.at=t;const f=render();return [f.ball,f.p]},
 audit(){
  const {sample,moment,duration,goalTime,shotTime,keeper,hits,traps,chapters}=state.clip;
  const contacts=[],errors=[],handDistances=[],floor=[],pose=(id,t)=>{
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
   const foot=actor.legs.find(l=>l.side===(h.side||-1)).foot;
   contacts.push(+foot.localToWorld(V(0,-.024,.061)).distanceTo(b).toFixed(3))
  }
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
   const f=moment(t);frame(f);const pt=V(...f.ball).project(cam);
   if(f.index===1)continue;
   const dst=V(...f.ball).sub(cam.position);
   ray.near=cam.near;ray.far=dst.length()-.11;ray.set(cam.position,dst.normalize());
   if(ray.intersectObject(structure,false).length)blocked.push([f.index,f.t.toFixed(2)]);
   checked++;if(Math.abs(pt.x)>1||Math.abs(pt.y)>1||pt.z>=1)missing.push([f.index,f.t.toFixed(2)])
  }
  return {checked,blocked:[blocked.length,blocked[0]],missing:[missing.length,missing[0]],contacts,identical,floor:Math.min(...floor),glove:Math.min(...handDistances),errors,res:[renderer.domElement.width,renderer.domElement.height]}
 }
};