import * as T from 'three';
import {stadium,canvas,texture} from './field.js';
import {player} from './players.js';
import {ids,names,hero,goalTime,goalPoint,shotTime,sample,clamp,mix,smooth,duration,moment,chapters} from './timeline.js';
import {overlay,controls} from './tv.js';
const $=id=>document.getElementById(id),V=(...a)=>new T.Vector3(...a);
const query=new URLSearchParams(location.search),test=query.has('test');
const faces=document.fonts.load("700 28px Match",Object.values(names).join('')+'海港城').catch(()=>{});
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
const animate=stadium(scene),players=ids.map(id=>player(id,scene));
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
const track=[],spins=[];
let rotation=new T.Quaternion();
for(let i=0;i<=1120;i++){
 let t=Math.min(18.59,i/60),b=sample(t).ball;
 const last=track.at(-1);
 if(i===960)rotation.identity();
 else if(last){
  const dx=b[0]-last[0],dz=b[2]-last[1],s=Math.hypot(dx,dz);
  if(s>.00001)rotation.premultiply(new T.Quaternion().setFromAxisAngle(V(dz,0,-dx).normalize(),Math.min(.64,s/.112)*(b[1]>.31?.63:1)))
 }
 spins.push(rotation.clone());track.push([b[0],b[2]])
}
function focus(t){
 let x=0,z=0,w=0;
 for(let k=-30;k<=30;k++){
  const u=clamp(t*60+k,t>=16?960:0,t>=16?1114:928),j=Math.floor(u),a=31-Math.abs(k);
  x+=mix(track[j][0],track[j+1][0],u-j)*a;z+=mix(track[j][1],track[j+1][1],u-j)*a;w+=a
 }
 return [x/w,z/w]
}
function frame(f){
 let {t,p,index:i}=f,a=p[hero],b=V(...f.ball);
 const pos=cam.position,look=V();let fov;
 if(i===0||i===5){
  const [x,z]=focus(t),[next]=focus(t+.54);
  const push=smooth((x-68)/26);
  let cx=clamp(x+(next-x)*.36+1.4,20,95.2),cz=mix(z,34.6,push*.46);
  if(i===5)cx=52.5;
  pos.set(cx*.72+14.7,23.8-3.1*push,Math.min(77.4,76.95+.055*(cz-34)));look.set(cx,.66,cz);
  fov=26.6-3.52*push;
 }else if(i===1){
  const u=smooth((t-10.92)/4.9);
  pos.set(a.x+3.51+.37*u,1.39+.24*u,a.z+4.56-2.72*u);
  look.set(a.x-.48,1.27+.09*u,a.z-.11);fov=24.3+1.6*u;
 }else if(i===2){
  const u=smooth((t-8.78)/1.72);
  pos.set(96.8+u*3.2,2.82,53.7-2.3*u);
  look.set(mix(a.x+1.7,103.5,u),.96,mix(a.z,35,u));fov=27.5;
 }else if(i===3){
  const u=smooth((t-8.17)/1.6);
  pos.set(77.6+u*8.15,2.58,44.3-6.78*u);
  look.set(mix(a.x+1.1,102,smooth((t-9.18)/.94)),1.11,mix(a.z,35.15,u));fov=29;
 }else{
  pos.set(110.6,1.74,37.19-.48*(t-8.59));look.set(99.14,.83-1.89*smooth((t-9.6)/.55),35.12);fov=42
 }
 cam.near=i===0||i===5?8:.065;cam.fov=fov;cam.lookAt(look);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 sun.target.position.set(look.x,0,look.z);sun.position.copy(sun.target.position).add(V(30,41,17));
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
let state={at:0,paused:test,speed:1},ui;
function render(){
 const f=moment(state.at),t=f.t;
 const lensDistance=frame(f);
 players.forEach(({pose,id},i)=>{let p=f.p[id];pose(p,t);patch(i,p.x,p.z,1.3)});
 ball.position.set(...f.ball);
 const sub=t*60,j=Math.floor(sub);ball.quaternion.slerpQuaternions(spins[j],spins[j+1],sub-j);
 patch(22,f.ball[0],f.ball[2],.49+.16*Math.min(2,f.ball[1]));shadow.instanceMatrix.needsUpdate=true;
 animate(t,t>=16?-1:t-goalTime-.102,goalPoint);
 const close=f.index===1;
 if(close)renderer.setRenderTarget(rt);
 renderer.render(scene,cam);
 if(close){renderer.setRenderTarget(null);lens.uniforms.focus.value=lensDistance;renderer.render(quad,ortho)}
 const a=f.p[f.focus],pt=V(a.x,2.17,a.z).project(cam);
 overlay(f,[(pt.x+1)*960,(1-pt.y)*540]);ui?.(f);
 $('waiting').hidden=true;
 return f
}
await faces;
ui=controls(state,render);render();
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
 if(!state.paused&&!document.hidden){budget(d);state.at=(state.at+Math.min(d,.11)*state.speed)%duration;render()}
 requestAnimationFrame(loop)
}
if(!test)requestAnimationFrame(loop);
if(test)window.lab={chapters,duration,seek(at){state.at=at;const f=render();return {time:f.t,index:f.index,ball:f.ball,p:f.p}},audit(){
 const contacts=[],errors=[],handDistances=[],floor=[];
 for(let j=0;j<=500;j++){
  let t=9.5+j/500,keeper=players.find(q=>q.id===1);keeper.pose(sample(t).p[1],t);keeper.root.updateMatrixWorld(true);
  for(const arm of keeper.arms)floor.push(arm.hand.localToWorld(V(0,-.095,0)).y);
 }
 for(const t of [.28,1.98,2.93,4.55,4.91,6.68,7.36,7.85,8.32,9.38,16.85,17.72]){
  const f=sample(t),b=V(...f.ball);
  for(const q of players){
   const a=f.p[q.id];
   if(![a.trap,a.hit].some(k=>k&&Math.abs(k.time-t)<.01)&&!(q.id===110&&t>7&&t<8.5))continue;
   q.pose(a,t);q.root.updateMatrixWorld(true);
   const side=a.trap?.time===t?a.trap.side:-1,foot=q.legs.find(l=>l.side===side).foot;
   const dist=foot.localToWorld(V(0,-.024,.061)).distanceTo(b);
   contacts.push([t,q.id,+dist.toFixed(3)])
  }
 }
 const goalie=players.find(q=>q.id===1);
 for(let i=0;i<=50;i++){
  const t=9.5+i/100,f=sample(t),b=V(...f.ball);
  goalie.pose(f.p[1],t);goalie.root.updateMatrixWorld(true);
  for(let j of goalie.arms)handDistances.push(j.hand.localToWorld(V(0,-.067,0)).distanceTo(b))
 }
 scene.traverse(o=>{const arr=o.geometry?.attributes.position?.array;if(arr?.some(v=>!Number.isFinite(v)))errors.push(o.geometry.type)});
 let visible=0,checked=0;const missing=[],blocked=[];
 const structure=scene.getObjectByName('structure'),ray=new T.Raycaster();
 for(let t=0;t<duration;t+=.04){
  let f=moment(t);frame(f);const pt=V(...f.ball).project(cam);
  if(f.index===1)continue;
  const dst=V(...f.ball).sub(cam.position);
  ray.near=cam.near;ray.far=dst.length()-.11;ray.set(cam.position,dst.normalize());
  if(ray.intersectObject(structure,false).length)blocked.push([f.index,t.toFixed(2)]);
  checked++;if(Math.abs(pt.x)<1&&Math.abs(pt.y)<1&&pt.z<1)visible++;else missing.push([f.index,t.toFixed(2)])
 }
 return {visible,checked,blocked:[blocked.length,blocked[0],blocked.at(-1)],contacts,minHandY:Math.min(...floor),glove:Math.min(...handDistances),errors,missing:[missing[0],missing.at(-1)],res:[renderer.domElement.width,renderer.domElement.height]}
}};
