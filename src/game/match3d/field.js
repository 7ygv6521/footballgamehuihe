import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
let seed=19074;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const isPot=n=>n>0&&(n&(n-1))===0;
export const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
export function texture(c,repeat=false,{srgb=true,anisotropy=4,mipmaps=true}={}){
 const w=c.width||1,h=c.height||1;
 const pot=isPot(w)&&isPot(h);
 const useMip=Boolean(mipmaps&&pot);
 const ctx=c.getContext('2d');
 let t;
 if(ctx&&typeof ctx.getImageData==='function'){
  const img=ctx.getImageData(0,0,w,h);
  const src=img.data, rowBytes=w*4;
  const data=new Uint8Array(src.length);
  for(let y=0;y<h;y++) data.set(src.subarray((h-1-y)*rowBytes,(h-y)*rowBytes),y*rowBytes);
  t=new T.DataTexture(data,w,h,T.RGBAFormat);
  t.flipY=false;
  t.generateMipmaps=useMip;
  t.minFilter=useMip?T.LinearMipmapLinearFilter:T.LinearFilter;
  t.magFilter=T.LinearFilter;
  t.needsUpdate=true;
  // Release detached 2D canvas GPU backing store immediately to prevent mobile VRAM pressure!
  c.width=0;c.height=0;
 }else{
  t=new T.CanvasTexture(c);
  t.generateMipmaps=useMip;
  t.minFilter=useMip?T.LinearMipmapLinearFilter:T.LinearFilter;
 }
 t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;
 t.anisotropy=useMip?anisotropy:1;
 if(repeat&&pot)t.wrapS=t.wrapT=T.RepeatWrapping;
 return t
}
function turf(lite=false){
 // Strict POT dimensions (2048x1024 desktop, 1024x512 tablet/mobile/safe) — avoids Adreno/WebGL1 NPOT SRGB8_ALPHA8 hangs and cuts mobile VRAM by ~80%
 const tw=lite?1024:2048,th=lite?512:1024;
 const c=canvas(tw,th),g=c.getContext('2d'),pix=g.createImageData(c.width,c.height),p=pix.data;
 const sw=c.width/113,sh=c.height/76;
 // The crossing pass of the mower is faint. Keep the primary bands aligned
 // with the penalty areas, and feather their edges like EA FC / eFootball to prevent optokinetic panning strobe.
 const lanes=Float32Array.from({length:c.width},(_,i)=>3.8*Math.tanh(16*Math.cos((i/sw-56.5)*Math.PI/5.833)));
 let col=0;
 for(let j=0;j<c.height;j++){
  const y=j/sh-4,scan=(rnd()-.5)*1.5+0.72*Math.tanh(16*Math.cos((y-34)*Math.PI/5.67));
  for(let i=0;i<c.width;i++){
   const x=i/sw-4,mow=lanes[i];
   const a=mow+scan+Math.sin(x*8+y*.05)*1.1+Math.sin(x*.43+y*1.13)*1.9+Math.cos(x*.92-y*.5)*1.4+(rnd()+rnd()+rnd()-1.5)*19+((j%7===0)?-2:0);
   const edge=Math.min(1,Math.max(0,Math.min(x,105-x,68-y,y)*.042+.994));
   const wear= Math.max(0,1-Math.hypot(Math.min(x,105-x)*.25,(y-34)*.18))*(.5+rnd());
   p[col++]=(65+a+wear*26)*edge;p[col++]=(137+a*1.21-wear*9)*edge;p[col++]=(65+a*.84-wear*14)*edge;p[col++]=255;
  }
 }
 g.putImageData(pix,0,0);g.scale(sw,sh);g.translate(4,4);
 g.lineCap='round';g.strokeStyle='rgba(6,40,8,.105)';g.lineWidth=.055;
 const blades=lite?4500:9000;
 for(let i=0;i<blades;i++){const x=rnd()*105,y=rnd()*68;g.beginPath();g.moveTo(x,y);g.lineTo(x+.09,y+rnd()*.17);g.stroke()}
 // Worn goalmouths and scuff marks are painted before the chalk.
 for(const side of [0,1]){
  g.save();if(side){g.translate(105,68);g.rotate(Math.PI)}
  const scuffs=lite?180:320;
  for(let j=0;j<scuffs;j++){
   const x=2.15+(rnd()+rnd()-1)*2.5,y=34+(rnd()+rnd()-1)*4.8;
   g.fillStyle=j%3?'rgba(142,118,57,.115)':'rgba(230,184,115,.174)';
   g.beginPath();g.ellipse(x,y,.05+.23*rnd(),.022+.075*rnd(),rnd()*2-1,0,7);g.fill();
  }
  g.restore()
 }
 g.strokeStyle='rgba(246,250,226,.94)';g.lineWidth=.13;g.lineCap='butt';g.fillStyle=g.strokeStyle;
 g.strokeRect(0,0,105,68);
 function line(x,z,u,v){g.beginPath();g.moveTo(x,z);g.lineTo(u,v);g.stroke()}
 function arc(x,y,r,a=0,b=Math.PI*2){g.beginPath();g.arc(x,y,r,a,b);g.stroke()}
 line(52.5,0,52.5,68);arc(52.5,34,9.15);arc(52.5,34,.11);g.fill();
 for(let i=0;i<2;i++){
  g.save();if(i){g.translate(105,68);g.rotate(Math.PI)}
  g.strokeRect(0,13.84,16.5,40.32);g.strokeRect(0,24.84,5.5,18.32);
  arc(11,34,.115);g.fill();arc(11,34,9.15,-.926,.926);arc(0,0,1,0,Math.PI/2);arc(0,68,1,-Math.PI/2,0);g.restore()
 }
 return texture(c,false,{srgb:true,anisotropy:lite?2:4})
}
// A second, fine-grained blade pattern resolves much smaller than the main pitch
// map. Hardware mipmaps blend it back to neutral as the camera pulls away.
function pitchMaterial(lite=false){
 const mat=new T.MeshStandardMaterial({map:turf(lite),roughness:.95});
 const sz=lite?128:256;
 const c=canvas(sz,sz),g=c.getContext('2d');
 g.fillStyle='#808080';g.fillRect(0,0,sz,sz);
 const count=lite?3000:12000;
 for(let i=0;i<count;i++){
  const x=rnd()*sz,y=rnd()*sz;
  g.strokeStyle=i%2?'#2222228a':'#dedede8a';
  g.beginPath();g.moveTo(x,y);g.lineTo(x+1.7*rnd()-1.4,y+.8+4*rnd());g.stroke()
 }
 const detail=texture(c,true,{srgb:false,anisotropy:lite?1:2});
 mat.userData.extraTextures=[detail];
 mat.onBeforeCompile=s=>{
  s.uniforms.grassBlades={value:detail};
  s.fragmentShader='uniform sampler2D grassBlades;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float fibre=texture2D(grassBlades,vMapUv*vec2(76.,51.)).r;
   diffuseColor.rgb*=.69+.62*fibre;
  `)
 };
 return mat
}
function ad(lite=false){
 const w=lite?1024:2048,c=canvas(w,64),g=c.getContext('2d');
 if(lite)g.scale(0.5,1);
 const copy=['◈  VANTA','NORTH / 11','∕∕∕   AERO','PRISM   ◀','✳   HALO','NORTH / 11','◇  APEX','∕∕∕   AERO'];
 copy.forEach((s,i)=>{
  const x=i*256;g.fillStyle=['#153669','#08172a','#00b4a5','#c72a39','#202e48','#131c31','#195b93','#152d51'][i];g.fillRect(x,0,256,64);
  g.fillStyle=i===4?'#89b1bc':'#fff';g.textAlign='center';g.font='italic 900 36px Arial';g.fillText(s,x+128,46,232)
 });return texture(c,true,{srgb:true,anisotropy:lite?1:2})
}
function fans(home,chant=false,lite=false){
 let local=home?81818:60906;
 const rnd=()=>((local=(Math.imul(local,1664525)+1013904223)>>>0)/4294967296);
 // One row of transparent supporters per terrace riser. Each figure has a different
 // silhouette; the offset changes on each step, so the gaps reveal the next row.
 const fw=lite?1024:2048,c=canvas(fw,128),g=c.getContext('2d');
 g.scale(lite?0.25:0.5,128/192);
 function ellipse(x,y,w,h,col){g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill()}
 function line(x,y,u,v,w,col){g.strokeStyle=col;g.lineCap='round';g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
 for(let i=0;i<64;i++){
  g.save();g.translate(i*64+32+rnd()*9-5,87+rnd()*34);
  const skin=['#915643','#bc8060','#efb487','#fac79f'][Math.floor(rnd()*4)];
  const hair=['#42291e','#37201b','#201e27','#b28766'][Math.floor(rnd()*4)];
  const primary=home?(rnd()<.42?'#be1d32':'#e53741'):(rnd()<.48?'#eaeff2':'#2681d3');
  const shirt=rnd()<.62?primary:['#121820','#fff4ea','#776765','#929fb0','#1a2331'][Math.floor(rnd()*5)];
  const raised=rnd()<(chant?.73:.052);
  const lean=(rnd()-.5)*.26;g.rotate(lean);
  line(-12,52,-15,121,21,'#1b2032');line(12,52,16,121,20,'#131d2c');
  line(0,0,0,49,43,shirt);
  for(const s of [-1,1]){
    const wave=rnd(),endY=-56-rnd()*17,up=raised||wave<(chant?.31:.048),end=up?endY:40;
    line(20*s,1,30*s,end*.48,14,shirt);
    line(30*s,end*.48,25*s,end,9,skin);
    ellipse(s*25,end,5,6,skin);
  }
  line(0,-10,0,-19,15,skin);ellipse(0,-28,12.5,16,skin);
  ellipse(-1,-37,13,9,hair);ellipse(-9,-31,4,8,hair);
  if(rnd()<.24)line(-11,-37,12,-37,7,primary);
  if(rnd()<.4&&raised){line(-31,-63,31,-63,10,primary);line(-11,-66,11,-66,3,'#ffe9d4')}
  if(rnd()<.32)line(-16,3,16,3,4,'#ece6d2');
  g.restore()
 }
 g.setTransform(1,0,0,1,0,0);
 const fade=g.createLinearGradient(0,0,0,128);fade.addColorStop(0,'rgba(4,8,18,.06)');fade.addColorStop(.5,'rgba(9,12,24,.21)');fade.addColorStop(1,'rgba(1,7,16,.91)');
 g.globalCompositeOperation='source-atop';g.fillStyle=fade;g.fillRect(0,0,fw,128);
 return texture(c,true,{srgb:true,anisotropy:lite?1:2})
}
export function stadium(scene,{openCameraBay=false,lite=false}={}){
 const ground=new T.Mesh(new T.PlaneGeometry(113,76),pitchMaterial(lite));
 ground.rotation.x=-Math.PI/2;ground.position.set(52.5,0,34);ground.receiveShadow=true;scene.add(ground);
 const pieces=[],panels=new Map(),flags=[],redTime={value:new T.Vector3()},blueTime={value:new T.Vector3()};
 function addGeo(geo,color,pos,rot){
  if(geo.index)geo=geo.toNonIndexed();geo.deleteAttribute('uv');geo.applyQuaternion(rot||new T.Quaternion());geo.translate(...pos);
  const rgb=new T.Color(color),a=[];for(let i=0;i<geo.attributes.position.count;i++)a.push(rgb.r,rgb.g,rgb.b);
  geo.setAttribute('color',new T.Float32BufferAttribute(a,3));pieces.push(geo)
 }
 function box(p,size,c,ang=0){addGeo(new T.BoxGeometry(...size),c,p,new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),ang))}
 function pole(a,b,r,c){
  let v=new T.Vector3(...b).sub(new T.Vector3(...a));
  addGeo(new T.CylinderGeometry(r,r,v.length(),lite?8:12),c,a.map((f,i)=>(f+b[i])/2),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
 }
 function rect(map,a,b,c,d,u=1,v=1,off=0){
  if(!panels.has(map))panels.set(map,{pt:[],uv:[]});
  let q=panels.get(map);q.pt.push(...a,...b,...c,...a,...c,...d);
  q.uv.push(off,0,off+u,0,off+u,v,off,0,off+u,v,off,v)
 }
 box([52.5,-.32,34],[205,.56,160],0x3d634f);
 const adtex=ad(lite),fansH=fans(true,false,lite),fansA=fans(false,false,lite),redCheer=fans(true,true,lite),blueCheer=fans(false,true,lite);
 // Strict POT banner textures (1024x128 desktop, 512x64 lite) — safe with RepeatWrapping on WebGL1/Adreno
 const bw=lite?512:1024,bh=lite?64:128;
 const banner=canvas(bw,bh),bg=banner.getContext('2d');
 if(lite)bg.scale(0.5,0.5);
 bg.fillStyle='#931b2c';bg.fillRect(0,0,1024,128);bg.fillStyle='#ffecdb';bg.font='900 50px Arial';bg.textAlign='center';bg.fillText('★   HARBOUR  CITY   •   EST.  1984   ★',512,82);
 const ban=texture(banner,true,{srgb:true,anisotropy:lite?1:2});
 const away=canvas(bw,bh),ab=away.getContext('2d');
 if(lite)ab.scale(0.5,0.5);
 ab.fillStyle='#185795';ab.fillRect(0,0,1024,128);ab.font='italic 900 50px Arial';ab.textAlign='center';ab.fillStyle='#f0f7ff';
 ab.fillText('★   BAY   •   BLUE AND WHITE   ★',512,82);
 const blueBan=texture(away,true,{srgb:true,anisotropy:lite?1:2});
 function flagMap(color,reverse){
  // Strict POT pennant texture (128x64)
  const flag=canvas(128,64),ctx=flag.getContext('2d');
  ctx.fillStyle=color;ctx.fillRect(0,0,128,64);
  ctx.fillStyle=reverse?'#c92532':'#fff3eb';
  ctx.fillRect(0,4,128,4);ctx.fillRect(0,56,128,4);
  ctx.font='900 38px Arial';ctx.textAlign='center';ctx.fillText('★',64,45);
  return texture(flag,false,{srgb:true,anisotropy:lite?1:2})
 }
 const pennants=[flagMap('#c91e32'),flagMap('#fff4ea',true),flagMap('#287ac9')];
 // Tiered terraces in an octagonal bowl. Every stand is built in local metres.
 const outline=[[-2,-9],[107,-9],[115,-1],[115,69],[107,77],[-2,77],[-10,69],[-10,-1]];
 for(let i=0;i<8;i++){
  let [ax,az]=outline[i],[bx,bz]=outline[(i+1)%8],w=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/w,dz=(bz-az)/w;
  const p=(u,h,z=0)=>[ax+u*dx+dz*z,h,az+u*dz-dx*z];
  function band(y,z,h,d,tex,cells,rows=1){
   const e=z*.415,f=(z+d)*.415;
   rect(tex,p(-e,y,z),p(w+e,y,z),p(w+f,y+h,z+d),p(-f,y+h,z+d),cells,rows,rnd())
  }
  const seats=(i===2||i===3||i===6)?fansA:fansH;
  band(.1,-4.7,.99,0,adtex,w/49);
  const rot=-Math.atan2(dz,dx),n=Math.ceil(w/13);
  // Each bank of seats has a dark staircase break. Tessellation lets groups
  // of fans move independently without adding a draw call per supporter.
  function bank(y,z,e){
   const stride=(w+2*e)/n,parts=Math.max(2,Math.ceil(stride/(lite?4.2:2.15))),offset=rnd();
   for(let j=0;j<n;j++)for(let s=0;s<parts;s++){
    const left=-e+j*stride+.47,a=left+(stride-.94)*s/parts,b=left+(stride-.94)*(s+1)/parts;
    rect(seats,p(a,y,z),p(b,y,z),p(b,y+1.92,z+.09),p(a,y+1.92,z+.09),(b-a)/39,1,offset+a/39)
   }
  }
  box(p(w/2,.41,0),[w,.87,.28],0x202839,rot);
  for(const [base,front,num,inc,step] of [[.69,.27,21,.443,.81],[11.55,17.1,22,.5,.81]]){
   for(let r=0;r<num;r++){
    const z=front+r*step,y=base+r*inc,e=z*.414;
    box(p(w/2,y-.33,z+.31),[w+2*e,.65,.84],r%3===2?0x343944:0x202532,rot);
    bank(y-.06,z,e)
   }
  }
  band(10.1,17,1.38,0,i===0||i===4?ban:adtex,(w+10)/34);
  band(.08,-.24,.95,0,i%2===0?(seats===fansA?blueBan:ban):adtex,w/23);
  // Low rails at the tier edge.
  box(p(w/2,11.51,16.79),[w+13.6,.13,.23],0x151f31,rot);
  box(p(w/2,9.99,16.84),[w+13.6,.18,.42],0x101722,rot);
  for(let j=0;j<=n;j++){
   const e=j/n,mid=e*w;
   for(const [z,h] of [[0,1.42],[17,11.34]]){
    const length=z?18:17,shift=(e-.5)*.83;
    const stairSteps=lite?10:18;
    for(let k=0;k<stairSteps;k++){
     const t=k/stairSteps;
     box(p(mid+shift*(z+t*length),h+t*(z?11:8.7),z+t*length),[1,.18,lite?2.1:1.25],0x86837c,-Math.atan2(dz,dx))
    }
   }
   const ceiling=!(openCameraBay&&i===4);
   if(ceiling){
   pole(p(mid,23,34),p(mid,21,5),.16,0x334453);
   pole(p(mid,25,33),p(mid,21,5),.09,0x65707b);
   pole(p(mid,11.4,17),p(mid,25,35),.22,0x253444);
   }
   if(j<n){
    if(ceiling){
    box(p(mid+w/n/2,21.6,18),[w/n+.22,.26,30],0x212d3d,-Math.atan2(dz,dx));
    box(p(mid+w/n/2,20.89,5),[w/n,.75,1.5],0x172937,-Math.atan2(dz,dx));
    const lampCount=lite?4:8;
    for(let k=0;k<lampCount;k++)box(p(mid+w/n*(k+.5)/lampCount,20.68,4.2),[w/n/(lampCount+1),.25,.22],0xf8ffff,-Math.atan2(dz,dx));
    }
    if(!lite||j%2===0){
     let x=mid+2+rnd()*4,z=3+rnd()*5,h=2+z*.51;
     pole(p(x,h,z),p(x,h+2.55,z),.022,0x444455);
     const a=p(x,h+2.5,z),b=p(x+2,h+2.5,z);
     const flag=new T.Mesh(new T.PlaneGeometry(2,1.22,lite?4:9,lite?1:2),new T.MeshBasicMaterial({map:pennants[seats===fansA?2:j%2],side:T.DoubleSide}));
     flag.position.set((a[0]+b[0])/2,h+1.92,(a[2]+b[2])/2);flag.rotation.y=-Math.atan2(dz,dx);flag.userData.red=seats===fansH;scene.add(flag);flags.push(flag)
    }
   }
  }
  for(let u=0;u<2;u++)pole(p(4.7*.415,1.12+u*.12,-4.7),p(w-4.7*.415,1.12+u*.12,-4.7),.045,0x121d29)
 }
 for(const [map,g] of panels){
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(g.pt,3));geo.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2));
  const material=new T.MeshBasicMaterial({map,alphaTest:.48,side:T.DoubleSide,color:map===adtex?0xffffff:0xc3c9d5});
  if(map===adtex){
   material.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     if(!gl_FrontFacing)diffuseColor=vec4(.014,.023,.032,1.);
    `)
   }
  }
  if(map===fansH||map===fansA){
   const col=[];
   for(let j=0;j<g.pt.length;j+=3){
    const height=g.pt[j+1],light=(height<11?.92:.67)-.075*Math.cos(height*7)+.06*Math.sin((g.pt[j]+g.pt[j+2])*.4);
    col.push(light,light,light+.04)
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(col,3));material.vertexColors=true;
   const chantTex=map===fansH?redCheer:blueCheer;
   material.userData.extraTextures=[chantTex];
   const sampleCall=lite
    ? `vec4 watching=texture2D(map,vMapUv);
       float delay=.14*fract(sin(floor(vMapUv.x*64.)*12.47)*211.);
       float response=smoothstep(delay,.84+delay,terraceTime.y);
       diffuseColor*=mix(watching,texture2D(chantMap,vMapUv),response);`
    : `vec4 watching=texture2D(map,vMapUv,terraceTime.z);
       float delay=.14*fract(sin(floor(vMapUv.x*64.)*12.47)*211.);
       float response=smoothstep(delay,.84+delay,terraceTime.y);
       diffuseColor*=mix(watching,texture2D(chantMap,vMapUv,terraceTime.z),response);`;
   material.onBeforeCompile=s=>{
    s.uniforms.terraceTime=map===fansH?redTime:blueTime;
    s.uniforms.chantMap={value:chantTex};
    s.fragmentShader='uniform sampler2D chantMap;uniform vec3 terraceTime;\n'+s.fragmentShader.replace('#include <map_fragment>',sampleCall);
    s.vertexShader='uniform vec3 terraceTime;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float phase=dot(position,vec3(.79,9.31,.97));
     float amount=.045+terraceTime.y*.20;
     float bounce=sin(phase+terraceTime.x*(6.+sin(phase*1.8)*1.6));
     transformed.y+=uv.y*(bounce*amount+.13*terraceTime.y);
    `)
   }
  }
  scene.add(new T.Mesh(geo,material))
 }
 for(const x of [0,105])for(const z of [0,68]){
  // The recorded kick is on the corner itself. Keep the pole outside the
  // goal line and clear of the ball, the support leg and the return path.
  const side=x<52?-1:1,fx=x+side*.48,fz=z+(z<34?.22:-.22);
  pole([fx,0,fz],[fx,1.52,fz],.023,0xfff4bb);box([fx+side*.18,1.4,fz],[.37,.26,.014],0xff6331)
 }
 // Fixed broadcast rigs sit clear of the net and all playable space.
 for(const x of [0,105])for(const z of [20,27,41,48]){
  const dx=x===0?1:-1,dz=z<34?.27:-.27;
  const at=(forward,h,offset=0)=>[x+dx*(-3.6+forward),h,z+dz*forward+offset];
  box(at(0,.04),[.79,.075,.65],0x172332);
  pole(at(0,.08),at(0,.68),.061,0x445261);
  box(at(0,.69),[.57,.32,.32],0x223043,-Math.atan2(dz,dx));
  pole(at(.25,.7),at(.55,.7),.109,0xeee7d7);
  pole(at(.51,.7),at(.66,.7),.127,0x17212a);
  pole(at(.65,.7),at(.675,.7),.086,0x344856);
 }
 const nets=[];
 const netW=lite?36:66,netH=lite?13:22,netSide=lite?11:19,netTop=lite?9:15;
 for(const x of [0,105]){
  const sign=x?1:-1;
  const p=(back,h,z)=>[x+sign*back,h,34+z];
  for(let side of [-3.66,3.66]){
   pole(p(0,0,side),p(0,2.44,side),.064,0xffffff);
   pole(p(0,.03,side),p(2.3,.03,side),.037,0xdde4e7);
   pole(p(2.36,0,side),p(1.73,2.47,side),.017,0xced5d9);
   pole(p(1.73,2.47,side),p(0,2.44,side),.015,0xe2e5eb)
  }
  pole(p(0,2.44,-3.66),p(0,2.44,3.66),.066,0xffffff);
  const coords=[];
  function net(n,m,at){
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    let a=at(i/n,j/m);
    if(i<n)coords.push(...a,...at((i+1)/n,j/m));
    if(j<m)coords.push(...a,...at(i/n,(j+1)/m));
   }
  }
  net(netW,netH,(u,v)=>p(2.3-.62*v,2.44*v,7.32*u-3.66));
  for(let z of [-3.66,3.66])net(netSide,netH,(u,v)=>p((2.3-.62*v)*u,2.44*v,z));
  net(netW,netTop,(u,v)=>p(v*1.68,2.44,7.32*u-3.66));
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  let obj=new T.LineSegments(geo,new T.LineBasicMaterial({color:0xf9fcff,transparent:true,opacity:.32,depthWrite:false}));
  scene.add(obj);nets.push({x,sign,geo,coords});
 }
 let joined=new T.Mesh(mergeGeometries(pieces),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}));joined.name='structure';scene.add(joined);joined.receiveShadow=true;
 let flagTick=0;
 return function animate(t,impact,point,team,close=false,hit){
  const roar=impact>0?Math.min(1,impact*3.2)*Math.exp(-Math.max(0,impact-2)*.48):0;
  redTime.value.set(t,team===0?0:roar,close&&!lite?2.2:0);
  blueTime.value.set(t,team===1?0:roar,close&&!lite?2.2:0);
  if(!lite||flagTick++%3===0){
   for(let i=0;i<flags.length;i++){
    const q=flags[i].geometry.attributes.position;
    for(let j=0;j<q.count;j++)q.setZ(j,(.16+(flags[i].userData.red?redTime:blueTime).value.y*.105)*(q.getX(j)+1)*Math.sin(q.getX(j)*4+t*4+i+q.getY(j)*.7));
    q.needsUpdate=true
   }
  }
  // Evaluate both ends analytically. A seek, replay cut or clip swap must
  // leave neither moving vertices nor stale deformation on the other goal.
  if(hit)impact=t-hit.at;
  for(const net of nets){
   const {x,sign,coords,geo}=net,attr=geo.attributes.position;
   if(!point||Math.abs(point[0]-x)>3||!(impact>=0&&impact<1.8)){
    if(net.moved){attr.array.set(coords);attr.needsUpdate=true;net.moved=false}
    continue
   }
   for(let j=0;j<coords.length;j+=3){
    const dy=coords[j+1]-(hit?.y??point[1]),dz=coords[j+2]-(hit?.z??point[2]);
    const dx=coords[j]-(hit?.x??x);
    const r2=dy*dy+dz*dz+(hit?dx*dx:0),u=impact-.032*Math.sqrt(r2);
    const weight=Math.min(1,Math.abs(coords[j]-x)/.45)*Math.min(1,Math.max(0,coords[j+1]-.024)/.29);
    const push=u>0?.72*Math.sin(u*16)*Math.exp(-4.7*u-1.82*r2)*weight:0;
    attr.array[j]=coords[j]+sign*push*(hit?.side?.26:1);
    attr.array[j+2]=coords[j+2]+(hit?.side?Math.sign(hit.z-34)*push:0)
   }
   net.moved=true;attr.needsUpdate=true
  }
 }
}
