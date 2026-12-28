import * as T from 'three';
import {canvas,texture} from './field.js';
const {sin,cos,PI,max,min,abs,sqrt}=Math, V=(...a)=>new T.Vector3(...a),Y=V(0,1,0);
const clamp=(x,a=0,b=1)=>max(a,min(x,b)),mix=(x,y,t)=>x+(y-x)*t;
const smooth=x=>(x=clamp(x),x*x*(3-2*x));
const bell=x=>Math.exp(-x*x);
function cloth(){
 const c=canvas(2048,2048),ctx=c.getContext('2d');
 ctx.fillStyle='white';ctx.fillRect(0,0,128,128);
 const names=['','LIN','ZHOU','QIN','XU','LUO','SHEN','GU','CHEN','HAN','LU','JIANG','','','','','','','MAX','LEO','KARL','NOAH','IVAN','PAULO','LEON','MILO','ERIK','ALLEN','OSCAR','LUCA'];
 for(let i=1;i<=32;i++){
  ctx.save();ctx.translate(i%6*340,Math.floor(i/6)*340);
  ctx.fillStyle=i<17?'#112b46':'#fff7df';ctx.textAlign='center';
  ctx.font='900 39px Arial';ctx.fillText(names[i]||'FC',170,49,300);
  ctx.font='900 280px Arial';ctx.fillText(String(i>16?i-16:i),170,298,288);ctx.restore()
 }
 ctx.save();ctx.translate(1700,1700);ctx.fillStyle='white';ctx.font='italic 900 80px Arial';ctx.textAlign='center';ctx.fillText('VANTA',170,198,314);ctx.restore()
 return texture(c)
}
let atlas;
const ellipsoid=new T.SphereGeometry(1,12,9),low=new T.SphereGeometry(1,8,6),plane=new T.PlaneGeometry(1,1);
export function player(id,scene){
 atlas??=cloth();
 const red=id>100,n=id%100,keeper=n===1,hero=id===110;
 const shade=keeper?(red?0xffb11a:0x20cb89):red?0xd61930:0xf3f5ed;
 const trim=keeper?0x122037:red?0xffe8c4:0x1259af;
 const shorts=keeper?0x122533:red?0xfff6e8:0x124399;
 const socks=keeper?shade:red?0xd0192c:0xf0f2fc;
 const shoe=[0xffb216,0x101622,0xf4efcf,0xcce526,0x171e30,0xff4826][(id+1)%6];
 const hair=[0x211616,0x1a1618,0x402c1d,0x131314,0x7a4c29,0x241917][(id*5)%6];
 const skin=hero?0xb97751:[0xcd8356,0xa4613f,0x8e5236,0xe7ab7e,0xd09266,0x6e3b29,0xdca27b][(id*3)%7];
 const size=hero?1.018:keeper?1.062:.96+((id*7)%10)*.009;
 const root=new T.Group(),bones=[];
 function joint(p,x=0,y=0,z=0){
  const b=new T.Bone();b.position.set(x,y,z);p.add(b);bones.push(b);return b
 }
 const body=joint(root),chest=joint(body),head=joint(chest,0,.61,.018);
 const attr={position:[],normal:[],uv:[],skinIndex:[],skinWeight:[],color:[]},indices=[];
 // One draw call per player. Surface patches use bone-local vertices and an atlas.
 function shape(parent,g,color,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,patch=0){
  const mat=new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(sx,sy,sz));
  const norm=new T.Matrix3().getNormalMatrix(mat),bone=bones.indexOf(parent);
  const col=new T.Color(color),{position,normal,uv}=g.attributes,off=attr.position.length/3,temp=V();
  for(let i=0;i<position.count;i++){
   temp.fromBufferAttribute(position,i).applyMatrix4(mat);attr.position.push(temp.x,temp.y,temp.z);
   temp.fromBufferAttribute(normal,i).applyMatrix3(norm).normalize();attr.normal.push(temp.x,temp.y,temp.z);
   if(patch)attr.uv.push((patch%6*340+uv.getX(i)*336)/2048,1-(Math.floor(patch/6)*340+(1-uv.getY(i))*336)/2048);
   else attr.uv.push(.024,.976);
   attr.skinIndex.push(bone,0,0,0);attr.skinWeight.push(1,0,0,0);
   attr.color.push(col.r,col.g,col.b)
  }
  if(g.index)for(const k of g.index.array)indices.push(off+k);else for(let i=0;i<position.count;i++)indices.push(off+i)
 }
 function oval(parent,color,x,y,z,a,b,c,rx=0,ry=0,rz=0,hi=false){
  shape(parent,hi?ellipsoid:low,color,x,y,z,a,b,c,rx,ry,rz)
 }
 function tube(p,c,rings,K=12){
  let points=[],ix=[];
  rings.forEach(([y,a,b,z=0,offset=0],j)=>{
   for(let i=0;i<K;i++){
    let t=i*2*PI/K;points.push(offset+a*sin(t),y,z+b*cos(t));
    if(j){let h=j*K+i,q=j*K+(i+1)%K;ix.push(h-K,q-K,h,q-K,q,h)}
   }
  });
  for(let j of [0,rings.length-1])for(let i=1;i<K-1;i++){
   let a=j*K;ix.push(...(j?[a,a+i+1,a+i]:[a,a+i,a+i+1]))
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(ix);g.computeVertexNormals();shape(p,g,c)
 }
 // Pelvis and shaped jersey, tapered collar, shoulder tapes and chest badges.
 oval(body,shorts,0,.006,-.008,.177,.116,.127);
 tube(chest,shade,[[.028,.179,.127],[.056,.186,.132],[.092,.173,.124],[.119,.18,.13],[.154,.167,.12],[.225,.158,.117],[.31,.182,.13],[.415,.211,.147,.008],[.485,.215,.13],[.521,.189,.112],[.556,.102,.089]],18);
 tube(chest,skin,[[.515,.08,.079],[.643,.071,.07,.018]]);
 tube(chest,trim,[[.523,.122,.1],[.545,.109,.093],[.563,.086,.08]]);
 tube(chest,trim,[[.041,.183,.132],[.054,.188,.136]]);
 shape(chest,plane,0xffffff,0,.33,-.144,.286,.341,1,-.065,PI,0,red?n+16:n);
 shape(chest,plane,red?0xffffff:0x103467,0,.348,.155,.285,.258,1,.13,0,0,35);
 oval(chest,trim,.098,.451,.142,.031,.038,.007);
 oval(chest,shorts,.098,.459,.149,.018,.014,.004);
 oval(chest,trim,-.105,.448,.142,.03,.009,.005,0,0,.24);
 // Face profile, cheekbones, brows, ears, hairline and individual hairstyles.
 const w=hero?1:.96+(id%4)*.02;
 tube(head,skin,[[-.005,.043,.045,.047],[.024,.075,.08,.026],[.079,.091,.107,.009],[.118,.094,.106,.004],[.178,.09,.102,-.003],[.213,.057,.066,-.014],[.225,.02,.02,-.018]],16);
 oval(head,skin,0,.088,.114,.015,.03,.019,-.31,0,0,true);
 for(let s of [-1,1]){
  oval(head,skin,s*.091,.082,.0,.016,.034,.02);
  oval(head,0x493128,s*.036,.123,.104,.024,.005,.006,-.04,s*.23,s*.16);
  oval(head,0xe8ded0,s*.036,.109,.105,.017,.005,.004,0,s*.22);
  oval(head,0x221c19,s*.035,.109,.108,.007,.006,.004);
  oval(head,hair,s*.084,.13,-.028,.015,.051,.061);
 }
 oval(head,0x6b392c,0,.048,.11,.028,.005,.005);
 oval(head,hair,0,.179,-.014,.101*w,.068,.117,.03,.05,-.04,true);
 oval(head,hair,0,.135,-.067,.09,.087,.057);
 if(hero||n%3===2){
  for(let i=0;i<20;i++){
   const u=i*2.4,v=.036+.05*(i%5)/4;
   oval(head,hair,v*cos(u),.217+.025*sin(i*1.77),v*sin(u),.033,.04,.046,-.42,.2*i)
  }
 }else if(n%3===0){
  oval(head,hair,0,.213,.015,.097,.064,.112,-.38,0,.22,true);
  oval(head,hair,.015,.218,-.11,.046,.049,.048)
 }
 if(hero||n%5===0)oval(head,0x39261e,0,.016,.07,.052,.018,.026);
 const legs=[],arms=[];
 for(const side of [-1,1]){
  let thigh=joint(body,.092*side,0,0),shin=joint(thigh,0,-.439),foot=joint(shin,0,-.434);
  tube(thigh,skin,[[-.47,.058,.061],[-.373,.071,.078],[-.226,.087,.092],[-.1,.089,.098]]);
  tube(thigh,shorts,[[-.284,.101,.105],[-.23,.099,.102],[-.07,.102,.12],[.037,.084,.11]]);
  tube(thigh,keeper?shade:red?shade:0xe5ecfd,[[-.281,.104,.106],[-.262,.101,.106]]);
  oval(shin,skin,0,.001,.006,.063,.079,.064);
  tube(shin,socks,[[-.46,.037,.041],[-.352,.041,.046],[-.22,.058,.06,-.01],[-.148,.064,.07,-.014],[-.043,.058,.061]]);
  tube(shin,trim,[[-.092,.061,.066,-.003],[-.075,.061,.065,-.003]]);
  oval(foot,shoe,0,-.029,.055,.06,.059,.136,.11,0,0,true);
  oval(foot,0x151923,0,-.069,.054,.061,.018,.136);
  for(let j=0;j<3;j++)oval(foot,0xfff4dc,.051*side,-.025,j*.021+.044,.007,.025,.006,-.35);
  let upper=joint(chest,side*.206,.461),fore=joint(upper,0,-.316),hand=joint(fore,0,-.254);
  oval(upper,shade,0,-.054,0,.086,.124,.093);
  tube(upper,shade,[[-.183,.071,.078],[-.075,.081,.088],[.02,.07,.065]]);
  tube(upper,trim,[[-.185,.073,.079],[-.162,.074,.081]]);
  tube(upper,skin,[[-.342,.043,.043],[-.25,.061,.062],[-.17,.058,.064]]);
  oval(fore,skin,0,0,0,.045,.046,.048);
  tube(fore,skin,[[-.266,.031,.031],[-.18,.041,.038],[-.07,.053,.053],[.014,.044,.044]]);
  if(keeper||side===1)tube(fore,0xefefdf,[[-.27,.04,.04],[-.227,.039,.04]]);
  oval(hand,keeper?0xf5efdd:skin,0,-.066,.008,keeper?.05:.031,keeper?.11:.084,keeper?.078:.049);
  oval(hand,keeper?0x1e3541:skin,-side*.018,-.05,.048,.021,.044,.02,-.58);
  legs.push({side,thigh,shin,foot});arms.push({side,upper,fore,hand})
 }
 const geom=new T.BufferGeometry();
 for(let [key,x] of Object.entries(attr))geom.setAttribute(key,new (key==='skinIndex'?T.Uint16BufferAttribute:T.Float32BufferAttribute)(x,key==='uv'?2:key.startsWith('skin')?4:3));
 geom.setIndex(indices);
 const mesh=new T.SkinnedMesh(geom,new T.MeshStandardMaterial({map:atlas,alphaTest:.48,vertexColors:true,roughness:.83,side:T.DoubleSide}));
 mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;
 root.add(mesh);scene.add(root);
 // Geometry is already expressed in local joint coordinates.
 mesh.bind(new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),new T.Matrix4());
 root.scale.setScalar(size);
 const q=new T.Quaternion(),down=V(0,-1,0),delta=V(),dir=V(),knee=V(),axis=V();
 function pose(p,t){
  const {x,z,yaw,speed,phase,cheer=0,dive=0}=p;
  const run=clamp(speed/6.8),move=clamp(speed/.95),swing=sin(phase*PI*2),stride=cos(phase*PI*2);
  const hit=p.hit,dt=hit?t-hit.time:100,weight=hit?.power||0;
  const back=bell((dt+.17)/.115)*weight,follow=bell((dt-.117)/.141)*weight;
  const set=keeper?p.ready||0:0;
  const hip=.913-.038*run-.031*move*cos(phase*PI*4)+.005*sin(t*4+id)-.13*set-.043*back;
  root.position.set(x,0,z);root.rotation.y=yaw;
  body.position.set(-.024*swing*move,mix(hip,.19,dive)+.21*sin(PI*dive),0);
  body.rotation.set(.025+run*.09,-.125*stride*move+.15*(follow-back),-dive*1.52-.028*move*swing);
  chest.rotation.set(.036+.16*run+.21*set+back*.16-.27*follow-.2*cheer,.29*stride*move+.48*(back-follow),-.03*swing*move-.105*follow);
  head.rotation.set(.02+.04*sin(phase*PI*2)-cheer*.14+.14*set+.145*follow,p.look*.68-chest.rotation.y*.7,-.5*chest.rotation.z);
  for(const {side,thigh,shin,foot} of legs){
   let u=(phase+(side>0?.5:0))%1;
   const support=.58-.35*run,length=mix(1.38,3.93,run);
   let a=clamp((u-support)/(1-support)),amp=length*support*.5;
   let f=(u<support?amp-length*u:-amp+2*amp*smooth(a)-.14*run*sin(a*2*PI));
   let lift=Math.sin(a*PI)*(.1+.35*run*(1-a)*1.6);
   let ax=side*(.112+.135*set)-body.position.x;
   let ay=.094+move*lift,az=move*f+.028*side*(1-move),toe=move*(.15*run+.82*run*bell((a-.27)/.23))*sin(a*PI);
   if(side===-1&&hit){
    const bind=smooth((dt+.35)/.19)*(1-smooth((dt-.16)/.25));
    const drive=dt<0?mix(-.57*weight,.47,smooth((dt+.16)/.16)):mix(.47,.63*weight,smooth(dt/.14));
    const arc=dt<0?.4*back*(1-smooth((dt+.14)/.14)):.62*weight*smooth(dt/.16);
    az=mix(az,drive,bind);ay=mix(ay,.115+arc,bind);toe=mix(toe,.25*back-.37*follow,bind);ax=mix(ax,-.12,bind)
   }else if(side===1&&hit){
    let a=smooth((dt+.24)/.17)*(1-smooth((dt-.1)/.25));
    az=mix(az,.032,a);ay=mix(ay,.096,a);toe*=1-a
   }
   if(set){az+=side*.113*set;ay=mix(ay,.095,set*.7)}
   if(dive){az=mix(az,side*.23,dive);ay=mix(ay,.19+.23*max(0,side),dive);ax=mix(ax,side*.14,dive)}
   // Knee pole in front of the thigh, with the ankle held in ground space during stance.
   delta.set(ax-side*.092,ay-hip,az);
   q.setFromEuler(body.rotation).invert();if(!dive)delta.applyQuaternion(q);
   const d=clamp(delta.length(),.13,.872);dir.copy(delta).normalize();
   const along=(.439*.439-.434*.434+d*d)/(2*d);
   axis.set(0,0,1).addScaledVector(dir,-dir.z).normalize();
   knee.copy(dir).multiplyScalar(along).addScaledVector(axis,sqrt(max(0,.439*.439-along*along)));
   thigh.quaternion.setFromUnitVectors(down,knee.normalize());
   delta.copy(dir).multiplyScalar(d).addScaledVector(knee,-.439).normalize();
   shin.quaternion.setFromUnitVectors(down,delta).premultiply(q.copy(thigh.quaternion).invert());
   q.copy(thigh.quaternion).multiply(shin.quaternion);
   if(!dive)q.premultiply(body.quaternion);
   foot.rotation.set(toe,side*.09,0);foot.quaternion.premultiply(q.invert())
  }
  for(const {side,upper,fore,hand} of arms){
   const up=cheer*(.88+.09*Math.sin(t*5+side*1.7));
   let x=side*.78*move*stride+.22*run+.12-.34*set-side*.28*back;
   let spread=.15+run*.15+.43*set+.55*(follow+back);
   spread=mix(spread,2.44+.25*side+.16*sin(t*7),up);
   spread=mix(spread,side>0?2.98:2.65,dive);
   upper.rotation.set(mix(x,-.17,max(up,dive)),0,side*spread,'ZXY');
   fore.rotation.x=mix(-.35-.89*run-.39*set,-.15,max(up,dive));
   hand.rotation.x=-.09+.23*dive
  }
 }
 return {id,root,pose,foot:legs[0].foot,chest,head}
}
