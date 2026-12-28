import * as T from 'three';
import {stadium,canvas,texture} from '../broadcast/field.js';
import {player} from './players.js';
import {createTape} from './tape.mjs';

const $ = id=>document.getElementById(id), V=(...a)=>new T.Vector3(...a);
const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
const smooth=x=>(x=clamp(x),x*x*(3-2*x));
const clock=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
const params=new URLSearchParams(location.search),test=params.has('test');
const put=(id,text)=>{const el=$(id);if(el.textContent!==text)el.textContent=text};
const bits=document.querySelector('#play use');
const map=$('map').getContext('2d'),badges=document.querySelectorAll('#focus .badge,#goal .badge');

function mini(f){
 const g=map, x=13,y=12,w=326,h=210;
 g.clearRect(0,0,352,234);
 g.fillStyle='rgba(3,20,26,.58)';
 g.beginPath();g.roundRect(0,0,352,234,9);g.fill();
 g.lineWidth=1.75;g.strokeStyle='#eefffcca';
 g.strokeRect(x,y,w,h);
 g.beginPath();g.moveTo(176,12);g.lineTo(176,222);g.stroke();
 g.beginPath();g.arc(176,117,28,0,Math.PI*2);g.stroke();
 for(const end of [0,1]){
  const sx=x+w*end,side=end?-1:1;
  g.strokeRect(sx,55,51*side,124);
  g.strokeRect(sx,89,17*side,56);
  g.strokeRect(sx,106,-6*side,22)
 }
 function dot(a,b,r,color){
  g.fillStyle=color;g.beginPath();
  g.arc(x+clamp(a/105)*w,y+clamp(b/68)*h,r,0,Math.PI*2);g.fill()
 }
 const t=f.p[f.focus];
 if(t)dot(t.x,t.z,11.8,'#57ffc8');
 for(const id in f.p){
  const p=f.p[id];if(!p)continue;
  dot(p.x,p.z,6.9,'#041321');
  dot(p.x,p.z,5.3,id>100?'#ff495e':'#f9fbff')
 }
 dot(f.ball[0],f.ball[2],5.7,'#0b1326');dot(f.ball[0],f.ball[2],4.3,'#ffdf53')
}

// A symmetrical lens filter in recording time. Only a nearby stretch of ball
// motion is sampled. Discontinuous restarts have independent camera histories.
function follow(clip){
 const corners=clip.events.filter(e=>e.type==='setup'&&e.kind==='corner'&&e.z>60);
 const cache=new Map(),hz=20,last=Math.ceil(clip.duration*hz);
 function ball(i){
  if(!cache.has(i)){
   if(cache.size>350)cache.delete(cache.keys().next().value);
   cache.set(i,clip.ballAt(Math.min(clip.duration,i/hz)))
  }
  return cache.get(i)
 }
 const jump=(a,b)=>(a[0]-b[0])**2+(a[2]-b[2])**2>2.7**2;
 return (t,raw,cam,sun,replay)=>{
  const center=Math.round(t*hz);
  const span=replay?.47:1.02,lead=replay?.062:.128;
  let X=0,Y=0,Z=0,total=0;
  for(const dir of [-1,1]){
   let b=raw;
   for(let i=center+(dir===1?1:0); i>=0&&i<=last; i+=dir){
    const dt=i/hz-t-lead;
    if(Math.abs(dt)>span)break;
    const a=ball(i);if(clip.cutBetween(t,i/hz)||jump(a,b))break;b=a;
    const w=(1+Math.cos(dt*Math.PI/span))**2;
    X+=w*a[0];Y+=w*a[1];Z+=w*a[2];total+=w
   }
  }
  const x=total?X/total:raw[0],z=total?Z/total:raw[2];
  const high=total?Y/total:raw[1];
  const box=smooth((Math.abs(x-52.5)-23)/24);
  const close=smooth((z-32)/32);
  const knee=a=>a<=-4?0:a>=4?a:(a+4)**2/16;
  const cx=6.5+knee(x-6.5)-knee(x-98.5);
  // Leave the ball in the nearer third. Keep the receiving lanes, not the back of the stands.
  const flank=smooth((Math.abs(z-34)-13)/21);
  const far=smooth((33-z)/29)*(1-box*.87);
  const corner=corners.find(e=>e.time<=t+1e-8&&t<e.time+1.7&&!clip.cutBetween(e.time,t));
  const delivery=corner?1-smooth((t-corner.time-.9)/.8):0;
  const cz=delivery*2.8+z+(34-z)*(.17*box+(1-.17*box)*(.13+.18*flank))+.88*far;
  const cy=.78+Math.min(2.45,Math.max(0,high-.35))*.42;
  // The near post projects over a rising ball that is actually outside it.
  // Give the camera a steeper sightline towards the six-yard box, even on
  // shots that miss. Keep the original wide coverage for corners and crosses.
  const mouth=replay?0:box*(1-smooth((Math.abs(z-34)-9)/21));
  const ax=52.5+(cx-52.5)*(replay?.75:.57+.11*close+.198*mouth);
  const ay=replay?11.8+close*6:23.8-2.15*box+close*5.8+5.3*far+9.35*mouth;
  const az=replay?76+7*close:79+9*close-3.15*mouth;
  cam.position.set(ax,ay,az);
  cam.lookAt(cx,cy,cz);
  const depth=Math.hypot(cx-ax,cy-ay,cz-az);
  const reach=replay?17.2+2*close:24.8-4.1*box+3.4*close-5.75*far-2.56*mouth;
  // Widen only when necessary (a long aerial ball or a near-side corner).
  const flat=Math.hypot(cx-ax,cz-az);
  function fit(x,y,z){
   const u=x-ax,v=y-ay,w=z-az,k=(u*(cx-ax)+w*(cz-az))/flat;
   const fwd=Math.max(1,(k*flat+v*(cy-ay))/depth);
   return Math.max(Math.abs(w*(cx-ax)-u*(cz-az))/flat/1.55,Math.abs(v*flat-k*(cy-ay))/depth/.80)/fwd
  }
  let lens=Math.max(reach/depth*9/16,fit(...raw));
  if(Math.abs(x-52.5)>20){
   const end=x<52.5?0:105;
   const visible=smooth((Math.abs(x-52.5)-20)/16);
   lens+=visible*Math.max(0,fit(end,2.44,30.34)-lens,fit(end,.1,37.66)-lens,fit(end,2.44,37.66)-lens,fit(end,.1,30.34)-lens)
  }
  // Keep the actual kicker's feet clear of the playback controls while panning to the box.
  if(delivery)lens+=delivery*Math.max(0,1.24*fit(corner.x,.02,68)-lens);
  cam.fov=360/Math.PI*Math.atan(lens);
  cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
  sun.target.position.set(cx,0,cz);sun.position.set(cx+30,41,cz+17)
 }
}

// Score fixed tracking positions for the entire shot. Never dodge through a player mid-take.
function celebrationAngle(clip,goal){
 const frames=[];
 for(let u=.84;u<3.26;u+=.07){
  if(clip.cutBetween(goal.finish,goal.finish+u))break;
  const f=clip.sample(goal.finish+u);
  if(f.p[goal.actor])frames.push(f.p)
 }
 let choice=[0,6.8],best=-Infinity;
 for(let i=0;i<128;i++){
   const dx=6.8*Math.sin(i*Math.PI/64),dz=6.8*Math.cos(i*Math.PI/64);
   let penalty=0,alignment=0,closest=2,company=0;
   for(const row of frames){
     const p=row[goal.actor],x=p.x+dx,z=p.z+dz;
     if((x<.7||x>104.3)&&Math.abs(z-34)<5)penalty+=30;
     if(x< -1.7||x>106.7||z< -1.6||z>69.6)penalty+=4;
     alignment+=(dx*Math.sin(p.yaw)+dz*Math.cos(p.yaw))/6.8;
     const behind=[];
     for(const id in row){
       if(+id===goal.actor)continue;
       const q=row[id],a=q.x-p.x,b=q.z-p.z,v=(a*dx+b*dz)/46.24;
       // Reward a clear supporting run over either shoulder in the background.
       if(v<-.08&&v>-3.85&&((+id>100)===(goal.actor>100))){
        const lateral=Math.abs(a*dz-b*dx)/6.8, offset=lateral/(1-v);
        company+=smooth((offset-.42)/.44)*smooth((2.86-offset)/.65)*(1+.17*v)
       }
       if(v<0){
        // Perspective divide the signed distance on the camera plane.
        // Protect both the scorer's outline and distinct support runners.
        const side=(a*dz-b*dx)/(6.8*(1-v)),scale=1/(1-v);
        if(Math.abs(side)<2.85){
         penalty+=smooth((.51-Math.abs(side))/.35)*(.11+scale*1.12);
         if(scale>.276){
          for(const other of behind){
           const gap=Math.abs(side-other.side);
           const threshold=(scale+other.scale)*.248;
           const depth=smooth((.305-Math.abs(scale-other.scale))/.255);
           penalty+=(4.7*depth*depth+((+id>100)===(goal.actor>100)&&other.mate ? 1.24 : 0))*smooth((threshold-gap)/(.83*threshold))*(scale+other.scale)*.5
          }
          behind.push({side,scale,mate:(+id>100)===(goal.actor>100)})
         }
        }
       }
       if(v<=0||v>1.06)continue;
       const gap=Math.hypot(a-v*dx,b-v*dz);
       closest=Math.min(closest,gap);
       penalty+=Math.max(0,.9-gap)**2*5+Math.max(0,1.38-gap)*v
     }
   }
   const score=Math.min(company,frames.length*.68)*.46+alignment*.65+Math.min(company,frames.length*1.5)*.50+Math.min(1.1,closest)*4-penalty-30*Math.max(0,.71-closest);
   if(alignment<.3*frames.length)continue;
   if(score>best){best=score;choice=[dx,dz]}
 }
 return choice
}
// The three replays share all world samples. Only the optical centre and lens differ.
// Score possible touchline cameras once per shot. Don't cross the TV axis or
// switch cameras mid-kick just because two bodies overlap for a frame.
function reactionLens(clip,e){
 // Decide once at the whistle. Check possible foreground occluders at the
 // beginning, middle and end of the reaction. Never spin around the player.
 const rows=[.15,.34,.55,.75].filter(u=>!clip.cutBetween(e.time,e.time+u)).map(u=>clip.sample(e.time+u).p);
 let best=-Infinity,offset=[0,8];
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12,dx=Math.sin(a),dz=Math.cos(a);
  let cost=0;
  for(const row of rows){
   const p=row[e.id];if(!p)continue;
   const x=p.x+8*dx,z=p.z+8*dz;
   if(x<-.5||x>105.5||z<-.5||z>68.5)cost+=7;
   cost+=1-Math.cos(p.yaw+p.look*.28-a);
   for(const [id,q] of Object.entries(row)){
    if(+id===e.id)continue;
    const rx=q.x-p.x,rz=q.z-p.z,k=rx*dx+rz*dz;
    if(k< -2||k>8)continue;
    const lateral=Math.abs(rx*dz-rz*dx);
    cost+=(k>=0?3:1.2)*Math.max(0,1.15-lateral)*(k>5?.55:1)
   }
  }
  if(-cost>best){best=-cost;offset=[dx*8,dz*8]}
 }
 // One horizontal adjustment for the entire reaction, including the
 // signalling hand. Do not let it pull the lens away from the forward.
 const [dx,dz]=offset,ux=dz/8,uz=-dx/8;
 let shift=0;
 for(const row of rows){
  const d=Object.values(row).find(q=>q.flag>.18),p=row[e.id];
  if(!d||!p)continue;
  const x=d.x-p.x,z=d.z-p.z;
  const along=8-(x*dx+z*dz)/8,lateral=x*ux+z*uz;
  const excess=Math.abs(lateral)+.96-.446*along;
  if(along>4.6&&excess>Math.abs(shift)&&excess<1.67)shift=Math.sign(lateral)*Math.min(.94,excess)
 }
 return [dx,dz,shift]
}
function sideLens(clip,g,x,z,dist,dir){
 if(g.sidePos)return g.sidePos;
 const contact=[-.16,-.08,-.02,0,.055,.14].map(u=>clip.sample(Math.max(0,g.time+u)));
 let best=Infinity;
 for(const dx of [-1.8,3,-6,7,-9])for(const height of [4.75,7.3]){
  const cx=x+dx*dir,cz=z+dist;
  let cost=.016*Math.abs(dx+1.8)+.047*(height-4.75);
  for(const [i,f] of contact.entries()){
   const [bx,by,bz]=f.ball,vx=cx-bx,vz=cz-bz;
   const mag=Math.hypot(vx,vz);
   for(const [id,p] of Object.entries(f.p)){
    if(+id===+g.actor)continue;
    const depth=((p.x-bx)*vx+(p.z-bz)*vz)/mag;
    if(depth<=.04||depth>=mag||by+depth/mag*(height-by)>1.81)continue;
    const r=Math.abs((p.x-bx)*vz-(p.z-bz)*vx)/mag;
    cost+=Math.max(0,1-r/.53)*(i===3?3:1);
   }
  }
  if(cost<best){best=cost;g.sidePos=[cx,height,cz]}
 }
 return g.sidePos
}
// Choose the shoulder that separates the keeper from the striker on diagonal efforts.
function shoulder(clip,g,start,dir,side){
 if(g.flank!=null)return g.flank;
 let high=-Infinity;
 const frames=[g.time-.07,g.time+.075,g.time+.19,g.finish-.08].map(t=>clip.sample(t));
 for(const arm of [side*4.2,-side*4.2,side*6.6,-side*6.6]){
  let score=0;
  const x=start[0]-dir*9.6,z=start[2]+arm;
  for(const f of frames){
   const k=Object.values(f.p).find(p=>p.keeper&&(p.x<52.5)===(dir<0));
   if(!k)continue;
   const dx=k.x-x,dz=k.z-z,d=Math.hypot(dx,dz);
   let clearance=2;
   for(const q of Object.values(f.p)){
    if(q===k)continue;
    const u=q.x-x,v=q.z-z;
    const depth=(u*dx+v*dz)/d;
    if(depth<0||depth>d+.25)continue;
    const gap=Math.abs(u*dz-v*dx)/d;
    clearance=Math.min(clearance,gap)
   }
   score+=Math.min(1.38,clearance);
  }
  if(score>high){g.flank=arm;high=score}
 }
 return g.flank
}
function replayLens(clip,t,cam,view,g){
 const start=clip.ballAt(g.time),end=clip.ballAt(g.finish);
 const dx=end[0]-start[0],dz=end[2]-start[2],d=Math.max(1,Math.hypot(dx,dz));
 const dir=end[0]<52.5?-1:1,side=end[2]>=34?1:-1;
 const u=smooth((t-g.time+.14)/(g.finish-g.time+.32));
 const bx=clip.ballAt(t);
 const a=clip.ballAt(Math.max((g.earlier??g.time)-.9,t-.135)),b=clip.ballAt(Math.min(g.finish+.65,t+.135));
 const x=(a[0]+b[0]+2*bx[0])*.25,z=(a[2]+b[2]+2*bx[2])*.25;
 let tx=x,ty=.84,tz=z;
 if(view===1&&g.earlier!=null){
  const lead=clip.ballAt(g.earlier);
  const mx=(lead[0]+end[0])*.5,mz=(lead[2]+start[2]+34)/3;
  const w=Math.max(20,Math.abs(lead[0]-end[0])*1.35);
  cam.position.set(mx-3*dir,6.8,mz+w+5);
  tx=mx*.59+x*.41;tz=mz*.59+z*.41;
  cam.fov=28
 }else if(view===1){
  const dist=16+d*.52;
  cam.position.set(...sideLens(clip,g,(start[0]+end[0])*.5,(start[2]+end[2])*.5,dist,dir));
  cam.fov=28+Math.min(7,d*.26);
  const weight=.44;
  tx=x*weight+(start[0]+dx*(.34+.34*u))*(1-weight);
  tz=z*weight+(start[2]+dz*(.34+.34*u))*(1-weight)
 }else if(view===2&&g.restart==='penalty'){
  // Keep the ball against grass, out of the white advertising behind the goal.
  cam.position.set(start[0]-dir*8.65,5.25,start[2]+side*5.5);
  cam.fov=32-2.8*u;
  tx=start[0]+dx*(.29+.32*u);tz=start[2]+dz*(.2+.39*u);
  ty=.72
 }else if(view===2&&g.restart==='free'){
  // Look down the original shot axis. A wide shoulder offset lets the
  // attackers in front of the wall mask the instant of the deflection.
  const flight=clip.ballAt(Math.min(g.time+.12,g.finish));
  const line=clamp((flight[2]-start[2])/Math.max(.5,Math.abs(flight[0]-start[0])),-.79,.79);
  cam.position.set(start[0]-dir*8.65,8.8,start[2]-8.65*line-side*.95);
  cam.fov=32-10*u;
  const lock=smooth((t-g.time+.13)/.49);
  tx=x+(start[0]+dx*.42-x)*(.052+.115*lock);
  tz=z+(start[2]+dz*.42-z)*.12;
  ty=.68
 }else if(view===2){
  const acute=smooth((Math.abs(dz)-Math.abs(dx)*.4)/4.3);
  const flank=acute>0?side*4.2*(1-acute)+shoulder(clip,g,start,dir,side)*acute:side*4.2;
  cam.position.set(start[0]-dir*(6.9+2.7*acute),2.55+acute*1.41,start[2]+flank);
  cam.fov=34-9*u+(1+10*u)*acute;
  tx=x+(start[0]+dx*.42-x)*acute*.67;
  tz=z+(start[2]+dz*.42-z)*acute*.67;
  const keeper=Object.values(clip.sample(g.finish).p).find(p=>p.keeper&&Number(p.x<52.5)===Number(dir<0));
  // A pan straight to the far post can lose a keeper diving from outside the shot line.
  if(keeper){
   const k=(.34+.08*acute)*u;
   tx+=(keeper.x-tx)*k;tz+=(keeper.z-tz)*k
  }
  ty=.90;
 }else{
  cam.position.set(end[0]+dir*3.8,2.36,34+side*8.3);
  tx=x*.68+(end[0]-dir*2)*.32;tz=z*.68+34*.32;
  cam.fov=32+5*u
 }
 cam.lookAt(tx,ty+clamp(bx[1]-.65,0,2)*.48,tz);
 cam.updateProjectionMatrix();cam.updateMatrixWorld(true)
}
function sceneView(clip){
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false});
 const cam=new T.PerspectiveCamera(25,16/9,.065,245),scene=new T.Scene();
 const fixed=params.has('fixed')||test;
 renderer.domElement.id='pitch';$('picture').prepend(renderer.domElement);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 scene.background=new T.Color(0x9ec9ec);scene.fog=new T.FogExp2(0xc5d5df,.00445);
 const sun=new T.DirectionalLight(0xffebce,2.16);
 scene.add(sun,sun.target);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-34,right:34,top:28,bottom:-28,near:1,far:122});
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.018;sun.shadow.bias=-.00015;
 scene.add(new T.HemisphereLight(0xe4f3ff,0x9baf8b,1.61));
 const rim=new T.DirectionalLight(0xfff5de,1);rim.position.set(-8,6,-5);scene.add(rim);
 const animate=stadium(scene,{openCameraBay:true}),lens=follow(clip),reactions=new Map();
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
 // Separate the edge of the white ball from chalk and netting at broadcast distance.
 const edge=new T.Mesh(new T.SphereGeometry(.122,24,16),new T.MeshBasicMaterial({side:T.BackSide,color:0x1c2936}));
 m.add(edge);m.userData.edge=edge;
 m.castShadow=true;scene.add(m);return m
}
const ball=football();
// Small, depth-tested broadcast pointer. A contested ball has no declared owner.
const marker=new T.Group();
for(const [size,colour,y] of [[.31,0x13202d,0],[.224,0xffef8f,.022]]){
 const geom=new T.BufferGeometry(),s=size;
 geom.setAttribute('position',new T.Float32BufferAttribute([0,-s*.55,0,s,s*.73,0,-s,s*.73,0],3));
 const mesh=new T.Mesh(geom,new T.MeshBasicMaterial({color:colour,side:T.DoubleSide,fog:false}));
 mesh.position.set(0,y,y);marker.add(mesh);
}
scene.add(marker);
const caution=new T.Group();
for(const [w,h,c,offset] of [[.40,.57,0x121d2b,0],[.32,.49,0xff2844,.008]]){
 const pane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,fog:false}));
 pane.position.z=offset;caution.add(pane)
}
scene.add(caution);
const feet=new T.Mesh(new T.RingGeometry(.47,.532,48),new T.MeshBasicMaterial({transparent:true,opacity:.9,depthWrite:false,side:T.DoubleSide}));
feet.rotation.x=-Math.PI/2;scene.add(feet);
const c=canvas(64,64),g=c.getContext('2d'),grad=g.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'rgba(4,15,9,.69)');grad.addColorStop(.32,'rgba(4,16,10,.34)');grad.addColorStop(1,'rgba(4,15,9,0)');g.fillStyle=grad;g.fillRect(0,0,64,64);
const shadow=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false}),clip.ids.length+1);
shadow.frustumCulled=false;scene.add(shadow);
const dummy=new T.Object3D();dummy.rotation.x=-Math.PI/2;
function patch(i,x,z,s){dummy.position.set(x,.015,z);dummy.scale.set(s,s*.75,1);dummy.updateMatrix();shadow.setMatrixAt(i,dummy.matrix)}

 const players=new Map(),frustum=new T.Frustum(),bound=new T.Sphere(V(),3.5),pv=new T.Matrix4();
 const steps=[1920,1600,1280,960],start=fixed?0:innerWidth<850?2:0;
 let level=start,avg=0,samples=0,fast=0;
 const resize=()=>renderer.setSize(steps[level],steps[level]*9/16,false);
 resize();
 function budget(dt){
  if(fixed||dt>250)return;
  avg+=dt;
  if(++samples<40)return;
  const ms=avg/samples;avg=0;samples=0;fast=ms<19?fast+1:0;
  const next=clamp(level+(ms>35?1:fast>=4?-1:0),start,steps.length-1);
  if(next!==level){level=next;fast=0;resize()}
 }
 function draw(f,t,replay,goal){
  lens(t,f.ball,cam,sun,replay);
  if(replay?.goal&&replay.view)replayLens(clip,t,cam,replay.view,replay.goal);
  // A reaction shot bridges the dead-ball cut instead of moving the whole
  // formation between two near-identical wide shots of the offside.
  if(f.offside&&!replay&&!goal&&t>=f.offside.time+.115){
   const p=f.p[f.offside.id];
   if(p){
    const e=f.offside;
    if(!reactions.has(e.time))reactions.set(e.time,reactionLens(clip,e));
    const [dx,dz,shift]=reactions.get(e.time);
    const cx=p.x+dz*shift/8,cz=p.z-dx*shift/8;
    cam.position.set(cx+dx,1.925,cz+dz);
    cam.lookAt(cx,.80,cz);cam.fov=28.5+2.4*Math.abs(shift);
    cam.updateProjectionMatrix();cam.updateMatrixWorld(true)
   }
  }
  if(goal&&!goal.ownGoal&&!replay&&t>goal.finish+.84&&f.p[goal.actor]){
    const p=f.p[goal.actor];
    // Fixed side of the line of action. Keep the sideline in the background.
    if(!goal.close)goal.close=celebrationAngle(clip,goal);
    const [dx,dz]=goal.close;
    const toward=Math.atan2(dx,dz)-p.yaw;
    const glance=smooth((t-goal.finish-.84)/.27)*(1-smooth((t-goal.finish-2.18)/.72));
    p.look+=glance*(clamp(Math.atan2(Math.sin(toward),Math.cos(toward)),-.91,.91)-p.look);
    cam.position.set(p.x+dx,1.59,p.z+dz);cam.fov=25+4*smooth((t-goal.finish-1.25)/1.6);
    cam.lookAt(p.x,1.08,p.z);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
    sun.target.position.set(p.x,0,p.z);sun.position.set(p.x+30,41,p.z+17)
  }
  frustum.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  let count=0;
  for(const id of clip.ids){
   const p=f.p[id];let actor=players.get(id);
   if(!p){if(actor)actor.root.visible=false;continue}
   bound.center.set(p.x,1,p.z);
   const visible=frustum.intersectsSphere(bound);
   if(!visible){if(actor)actor.root.visible=false;continue}
   if(!actor||actor.isKeeper!==p.keeper){if(actor)scene.remove(actor.root);actor=player(id,scene,p.keeper);actor.isKeeper=p.keeper;players.set(id,actor)}
   actor.root.visible=true;actor.pose(p,f.poseTime??t);
   patch(count++,p.x,p.z,1.3)
  }
  const [bx,by,bz]=f.ball;
  ball.position.set(bx,by,bz);
  ball.userData.edge.scale.setScalar(.9+.1*smooth((cam.position.distanceTo(ball.position)-16)/23));
  const owner=f.p[f.own];
  marker.visible=!!owner&&!!f.held&&!goal&&!replay&&!params.has('clean')&&Math.hypot(owner.x-bx,owner.z-bz)<2.4;
  feet.visible=false;
  const culprit=f.p[f.focus];
  caution.visible=!!(culprit&&f.showCard&&!goal&&!replay&&!params.has('clean'));
  if(caution.visible){
   caution.position.set(culprit.x,2.61,culprit.z);
   caution.quaternion.copy(cam.quaternion);caution.rotateZ(-.12);
   caution.children[1].material.color.set(f.card==='red'?0xff233d:0xffdd2d);
   caution.scale.setScalar(clamp(cam.position.distanceTo(caution.position)/42,1.14,2.5));
   marker.visible=false
  }
  if(marker.visible){
   marker.quaternion.copy(cam.quaternion);
   marker.position.set(owner.x,2.42,owner.z);
   // Avoid drawing a possession cue over a second player's head.
   const pos=marker.position.clone().project(cam),temp=V();
   let raise=0;
   for(const q of Object.values(f.p)){
    if(q===owner||Math.abs(q.x-owner.x)+Math.abs(q.z-owner.z)>6)continue;
    temp.set(q.x,1.84,q.z).project(cam);
    const dy=temp.y-pos.y;
    const proximity=smooth((.048-Math.abs(temp.x-pos.x))/.023)*smooth((.082-dy)/.043);
    raise=Math.max(raise,proximity*Math.max(0,dy+.045))
   }
   if(raise>.026){
    marker.visible=false;feet.visible=true;
    feet.position.set(owner.x,.022,owner.z);
    feet.material.color.set(f.own>100?0xff7064:0xa5fffc);
   }else if(raise>0)marker.position.copy(pos.setY(pos.y+raise).unproject(cam));
   marker.children[1].material.color.set(f.own>100?0xff756b:0x93f5ff);
   marker.scale.setScalar(clamp(cam.position.distanceTo(marker.position)/57,.95,1.45));
  }
  ball.rotation.set(bz/.112,0,-bx/.112,'XZY');
  patch(count++,bx,bz,.49+.16*Math.min(2,by));
  shadow.count=count;shadow.instanceMatrix.needsUpdate=true;
  animate(t,goal?t-goal.finish-.102:-1,goal?.point,goal?.team,!!goal&&!replay&&t>goal.finish+.84,goal?.net);
  renderer.render(scene,cam)
 }
 return {cam,scene,renderer,players,draw,budget,ball}
}

// Replay seeks the identical recording at a lower angle. The live clock stays
// parked at the hand-off and resumes from that precise instant.
function mount(clip){
 const rig=sceneView(clip), duration=clip.duration,manualClock=test&&params.has('step');
 const shots=clip.markers.map(m=>({...m,finish:m.finish??m.time+.55})).sort((a,b)=>a.time-b.time);
 const goals=shots.filter(m=>m.goal),viewport=$('stage');
 for(const g of goals){
  const previous=shots[g.index-1];
  if(!previous||previous.goal||previous.cut!==g.cut||g.time-previous.time>4.4||(g.actor>100)!==(previous.actor>100))continue;
  const between=clip.events.filter(e=>e.time>previous.time&&e.time<g.time);
  if(!between.some(e=>['post','save','block'].includes(e.type)))continue;
  if(between.some(e=>['pass','catch','clear'].includes(e.type)))continue;
  g.earlier=previous.time
 }
 let t=0,paused=test,speed=1,replay=null,last=performance.now(),hide,selected=null;
 const bar=$('seek');
 const list=()=>$('kind').value==='shot'?shots:goals;
 const locate=m=>Math.max(0,m.time-5.4);
 function show(){
  viewport.classList.add('show');clearTimeout(hide);
  hide=setTimeout(()=>viewport.classList.remove('show'),2450)
 }
 function ticks(){
  const group=list();
  $('ticks').replaceChildren(...group.map(m=>{
   const dot=document.createElement('i');
   dot.style.left=(m.time/duration*100)+'%';
   if($('kind').value==='goal')dot.className='scored';
   return dot
  }));
  $('prev').disabled=$('next').disabled=!group.length
 }
 function jump(dir){
  const group=list();if(!group.length)return;
  const now=replay?.back??t;
  const idx=group.indexOf(selected);
  let m;
  if(idx!==-1&&now>=locate(selected)-.01&&now<selected.finish+.9)
   m=group[(idx+dir+group.length)%group.length];
  else m=dir>0?group.find(q=>q.time>now+.15)??group[0]:
    group.findLast(q=>q.time<now-.15)??group.at(-1);
  seek(locate(m));selected=m;show()
 }
 function playback(next){
  paused=next;
  viewport.classList.toggle('paused',paused);
  bits.setAttribute('href',paused?'#start':'#stop');
  $('play').setAttribute('aria-label',paused?'播放':'暂停');
  last=performance.now()
 }
 function pause(){playback(true)}
 function play(){if(t>=duration)seek(0);playback(false)}
 function toggle(){if(paused)play();else pause();show()}
 function seek(sec){
  t=clamp(Number(sec)||0,0,duration);replay=null;selected=null;
  if(t>=duration)pause();
  last=performance.now();return render()
 }
 function again(){
  if(replay){
   const {back,stay}=replay;seek(back);playback(stay)
  }else if(t>.1){
   replay={back:t,stay:paused};
   t=Math.max(0,t-5.25);playback(false);render()
  }
  show()
 }
 function describe(g){
  if(g.point)return;
  const f=clip.sample(clamp(g.finish,0,duration)),before=clip.sample(Math.max(0,g.time-.05));
  const after=clip.sample(Math.min(duration,g.finish+.12));
  g.point=f.ball.slice();
  g.point[0]=g.point[0]<52.5?0:105;
  let deepest=-1;
  for(let i=0;i<35;i++){
    const at=g.finish+i*.01;
    if(clip.cutBetween(g.finish,at))break;
    const sample=clip.ballAt(at),depth=Math.abs(sample[0]-g.point[0]);
    if(depth>deepest){
      deepest=depth;
      g.net={at,x:sample[0],y:sample[1],z:sample[2],side:Math.abs(sample[2]-34)>3.48}
    }
    if(g.net.side||deepest>depth+.008)break
  }
  g.minute=Math.max(1,Math.ceil(f.seconds/60));
  g.red=g.team===1;
  g.result=after.score.join(' – ')
 }
 function hud(f,g){
  const subject=replay?.goal;
  if(subject)describe(subject);
  const index=subject&&!subject.ownGoal?subject.actor:f.focus,q=f.p[index],red=index>100;
  const end=t>=duration;
  put('minute',clock(f.seconds));
  put('result',subject?.result??f.score.join(' – '));
  put('status',replay?'慢动作回放':end?'全场结束':(clip.half===240?'8 分钟短赛':'90 分钟')+' · '+(f.half===2?'下半场':'上半场'));
  $('lamp').style.background=replay||end?'var(--mint)':'#ff445c';
  $('speed').disabled=!!replay;
  $('speed').hidden=!!replay;
  $('detail').hidden=!replay&&!end;
  if(replay||end)put('detail',replay?'REPLAY   '+(replay.view?replay.view+' / 3   ·   ':'')+(replay.view===1&&replay.goal?.earlier!=null&&t<replay.goal.time-.64?'0.85×':'0.5×'):'全场结束');
  $('goal').hidden=!g;
  $('map').hidden=!!g||!!subject||!!f.offside;
  $('focus').hidden=!!g||!q;
  if(g){
   put('goalScore',g.result);put('team',(g.red?'海港城':'海湾联')+'   ·   '+g.minute+'′');
   put('scorer',!g.ownGoal&&g.actor?g.actor%100+'  '+clip.names[g.actor]:'乌龙球');
   badges[1].classList.toggle('red',g.red)
  }else{
   mini(f);
   // Fade the field diagram when a runner or ball occupies its screen area.
   const point=V(), crowded=viewport.matches('.show,.paused,:has(#tools:focus-within)');
   const overlap=(x,y,z)=>{
    point.set(x,y,z).project(rig.cam);
    if(point.z>1)return 0;
    return smooth((.234-Math.abs(point.x))/.085)*smooth((.30-Math.abs(point.y+(crowded?.55:.73)))/.11)
   };
   let shade=0;
   for(const p of Object.values(f.p))shade=Math.max(shade,overlap(p.x,1,p.z));
   // The ball can pass under the radar without a player nearby. Fade it
   // independently, ahead of the ball entering the actual canvas bounds.
   point.set(...f.ball).project(rig.cam);
   const high=crowded?.55:.73;
   const clear=point.z>1?0:smooth((.32-Math.abs(point.x))/.142)*smooth((.418-Math.abs(point.y+high))/.17);
   $('map').style.opacity=String((.84-.49*shade)*(1-.97*clear));
   if(q){
    put('number',String(index%100).padStart(2,'0'));
    put('name',clip.names[index]??'');
    $('event').dataset.card=subject||!f.showCard?'':f.card||'';
    put('event',subject?'进球回放':f.card&&!f.showCard?'犯规':f.label||'');$('energy').style.transform='scaleX('+q.energy+')';
    $('focus').classList.toggle('red',red);badges[0].classList.toggle('red',red);

   }
  }
  bar.value=t;$('progress').style.setProperty('--at',t/duration*100+'%');
  put('elapsed',clock(t));
  $('again').disabled=!replay&&t<=.1;
  const action=$('again').lastElementChild,word=replay?'返回':'慢放';
  if(action.textContent!==word)action.textContent=word
 }
 function render(){
  const g=goals.find(q=>t>=q.finish&&t<q.finish+3.26&&!clip.cutBetween(q.finish,t));
  if(g)describe(g);
  const f=clip.sample(t);
  rig.draw(f,t,replay,g);hud(f,g);return f
 }
 function tick(now){
  const dt=Math.max(0,now-last);last=now;
  if(!paused&&!document.hidden){
   rig.budget(dt);
   const old=t;
   t=Math.min(duration,t+Math.min(dt,105)*.001*(replay?(replay.view===1&&replay.goal?.earlier!=null&&t<replay.goal.time-.64?.85:.5):speed));
   if(replay){
    if(replay.goal&&t>=replay.goal.finish+.59&&replay.auto&&replay.view<3){
     const g=replay.goal;
     replay.view++;
     t=Math.max(0,g.time-(replay.view===2?.57:.32),clip.cuts.findLast(c=>c<=g.time)??0)
    }else if(t>=(replay.auto?replay.goal.finish+.65:replay.back)){
     t=replay.back;playback(replay.stay);replay=null
    }
   }else if(speed<=1&&!params.has('noreplay')){
    const g=goals.find(q=>q.finish+2.99>old&&q.finish+2.99<=t&&!clip.cutBetween(q.finish,q.finish+2.99));
    if(g){
     const next=clip.cuts.find(c=>c>g.finish);
     replay={back:next&&next-g.finish<3.4?next:t,stay:false,goal:g,auto:true,view:1};
     t=Math.max(0,g.earlier!=null?g.earlier-.47:g.time-.88,clip.cuts.findLast(c=>c<=g.time)??0)
    }
   }
   if(t>=duration)pause();
   render()
  }
  if(!manualClock)requestAnimationFrame(tick)
 }
 async function full(){
  try{
   if(document.fullscreenElement){await document.exitFullscreen();return}
   if(viewport.requestFullscreen)await viewport.requestFullscreen();
   else if(viewport.webkitRequestFullscreen)viewport.webkitRequestFullscreen();
   else return;
   try{await screen.orientation?.lock('landscape')}catch{}
  }catch{}
 }
 if(!viewport.requestFullscreen&&!viewport.webkitRequestFullscreen)$('full').hidden=true;
 $('play').onclick=toggle;$('full').onclick=full;$('again').onclick=again;
 $('prev').onclick=()=>jump(-1);$('next').onclick=()=>jump(1);
 $('kind').onchange=()=>{ticks();selected=null;show()};
 $('speed').onchange=e=>{speed=+e.target.value;show()};
 $('tools').addEventListener('click',e=>{const b=e.target.closest('button');if(b)b.blur()});
 document.addEventListener('visibilitychange',()=>{last=performance.now()});
 viewport.addEventListener('pointermove',show);
 viewport.addEventListener('pointerdown',show,true);
 $('pitch').addEventListener('click',e=>{if(e.pointerType!=='touch')toggle();else show()});
 document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('select,input,button,a'))return;
  const fn={' ':toggle,'[':()=>jump(-1),']':()=>jump(1),'r':again,'f':full,
    ArrowLeft:()=>seek(t-5),ArrowRight:()=>seek(t+5),
    ',':()=>{pause();seek(t-1/60)},'.':()=>{pause();seek(t+1/60)}}[e.key];
  if(fn){e.preventDefault();fn();show()}
 });
 let dragging=false,restore=false;
 bar.onpointerdown=()=>{dragging=true;restore=!paused;pause()};
 bar.oninput=()=>{seek(+bar.value);show()};
 const release=()=>{
  if(!dragging)return;
  dragging=false;if(restore&&t<duration)play();bar.blur()
 };
 window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
 bar.max=duration;put('total','/ '+clock(duration));
 $('kind').options[1].disabled=!goals.length;
 ticks();playback(paused);
 const event=params.has('event')?clip.events[Number(params.get('event'))]:null;
 const goal=goals[Number(params.get('goal'))-1];
 const offset=params.has('t')?+params.get('t'):event?event.time:goal?locate(goal):0;
 seek(offset);
 if(goal&&!event&&!params.has('t'))selected=goal;
 $('loading').hidden=true;
 window.liveTest={clip,seek,play,pause,render,
  review(sec,view=1){
   t=clamp(sec,0,duration);
   replay={back:Math.min(t+4,duration),stay:true,view,goal:goals.find(g=>g.finish>=t-.95&&(g.earlier??g.time)<=t+3)};
   return render()
  },camera:rig.cam,scene:rig.scene,renderer:rig.renderer,
  frame:manualClock?(dt=>tick(last+dt)):undefined,
  players:rig.players,jump,again,get time(){return t},get paused(){return paused},get replay(){return !!replay},get angle(){return replay?.view},get ball(){return rig.ball.position}};
 if(!test)show();
 last=performance.now();if(!manualClock)requestAnimationFrame(tick)
}

async function start(){
 const menu=$('fixture'),index=[1,2,3,4,5].includes(+params.get('match'))?+params.get('match'):1;
 menu.value=String(index);
 menu.onchange=()=>{const u=new URL(location.href);
  for(const k of ['goal','event','t','seed'])u.searchParams.delete(k);
  u.searchParams.set('match',menu.value);location.assign(u.href)};
 const clip=await new Promise((resolve,reject)=>{
   const w=new Worker('./pitch.js',{type:'module'});
   const custom=params.has('seed')&&/^\d{1,9}$/.test(params.get('seed'))?+params.get('seed'):null;
   w.postMessage({index,custom});
   w.onmessage=e=>{
    if(e.data.data){
     try{resolve(createTape(e.data.data))}catch(ex){reject(ex)}
    }else put('message','正在演算 '+(index===5?'90':'8')+' 分钟比赛  ·  '+Math.floor(e.data.progress*100)+'%')
   };
   w.onerror=e=>reject(new Error(e.message||'Worker'))
 });
 if(!Number.isFinite(clip.duration)||clip.duration<=0)throw Error('比赛记录无效');
 const names=Object.values(clip.names).join('')+'海湾联海港城上半场下半场全场结束进球慢动作回放';
 document.fonts.load('700 24px Match',names).catch(()=>{});
 mount(clip)
}
start().catch(error=>{
 console.error(String(error),error.stack?.slice(0,270));
 put('message','加载失败，请刷新页面或使用支持 WebGL 2 的浏览器。');
 $('loading').querySelector('a').hidden=false
});
