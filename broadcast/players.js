import * as T from 'three';
import {canvas,texture} from './field.js';
const {sin,cos,PI,max,min,abs,sqrt}=Math, V=(...a)=>new T.Vector3(...a),Y=V(0,1,0);
const clamp=(x,a=0,b=1)=>max(a,min(x,b)),mix=(x,y,t)=>x+(y-x)*t;
const smooth=x=>(x=clamp(x),x*x*(3-2*x));
const bell=x=>Math.exp(-x*x);
function cloth(){
 const c=canvas(2048,2048),ctx=c.getContext('2d');
 ctx.fillStyle='white';ctx.fillRect(0,0,128,128);
 const names=['','LIN','ZHOU','QIN','XU','LUO','SHEN','GU','CHEN','HAN','LU','JIANG','','','','','','MAX','LEO','KARL','NOAH','IVAN','PAULO','LEON','MILO','ERIK','ALLEN','OSCAR','LUCA'];
 for(let i=1;i<=32;i++){
  ctx.save();ctx.translate(i%6*340,Math.floor(i/6)*340);
  ctx.fillStyle=i<17?'#112b46':'#fff7df';ctx.textAlign='center';
  ctx.font='900 49px Arial';ctx.fillText(names[i]||'FC',170,51,300);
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
 const hair=[0x211616,0x1a1618,0x402c1d,0x131314,0x34211c,0x241917][(id*5)%6];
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
 const jersey=[[.018,.19,.143],[.056,.19,.14],[.092,.173,.124],[.119,.18,.13],[.154,.167,.12],[.225,.158,.117],[.31,.182,.13],[.415,.211,.147,.008],[.485,.215,.13],[.521,.189,.112],[.556,.102,.089]];tube(chest,shade,jersey,32);
 tube(chest,skin,[[.515,.08,.079],[.643,.071,.07,.018]]);
 tube(chest,trim,[[.523,.122,.1],[.545,.109,.093],[.563,.086,.08]]);
 tube(chest,trim,[[.026,.193,.146],[.039,.193,.146]],32);
 function print(back,patch,tint){
  const surf=new T.PlaneGeometry(1,1,14,20),{position,uv}=surf.attributes;
  for(let j=0;j<position.count;j++){
   let y=(back?.15:.231)+uv.getY(j)*(back?.355:.24),t=(uv.getX(j)-.5)*(back?1.79:1.68);
   let i=jersey.findIndex(row=>row[0]>=y),a=jersey[i-1],b=jersey[i],w=(y-a[0])/(b[0]-a[0]);
   let x=(mix(a[1],b[1],w)+.003)*sin(t),z=(mix(a[2],b[2],w)+.003)*cos(t);
   position.setXYZ(j,back?-x:x,y,(back?-z:z)+mix(a[3]||0,b[3]||0,w))
  }
  surf.computeVertexNormals();shape(chest,surf,tint,0,0,0,1,1,1,0,0,0,patch)
 }
 print(true,red?n+16:n,0xffffff);print(false,35,red?0xffffff:0x103467);
 oval(chest,trim,.098,.451,.142,.031,.038,.007);
 oval(chest,shorts,.098,.459,.149,.018,.014,.004);
 oval(chest,trim,-.105,.448,.142,.03,.009,.005,0,0,.24);
 // Face profile, cheekbones, brows, ears, hairline and individual hairstyles.
 const jaw=joint(head,0,.047,.111);
 const w=hero?1:.96+(id%4)*.02;
 tube(head,skin,[[-.006,.038,.041,.054],[.006,.059,.063,.038],[.029,.078,.077,.028],[.072,.09,.099,.011],[.088,.092,.104,.007],[.116,.091,.104,.004],[.13,.093,.109,.003],[.178,.09,.102,-.003],[.213,.057,.066,-.014],[.225,.02,.02,-.018]],24);
 oval(head,skin,0,.089,.112,.012,.032,.016,-.32,0,0,true);
 for(let s of [-1,1]){
  oval(head,skin,s*.091,.082,.0,.016,.034,.02);
  oval(head,hair,s*.034,.124,.106,.023,.004,.005,-.04,s*.32,s*.12);
  oval(head,skin,s*.011,.072,.119,.009,.006,.008);
  oval(head,0x693b2c,s*.01,.07,.124,.004,.002,.003);
  oval(head,0x40231d,s*.035,.11,.105,.017,.006,.005,0,s*.26);
  oval(head,0xe8ded0,s*.036,.109,.105,.015,.004,.005,0,s*.28);
  oval(head,0x221c19,s*.035,.109,.109,.005,.005,.004);
  oval(head,hair,s*.084,.13,-.028,.015,.051,.061);
 }
 oval(jaw,0x743527,0,0,-.003,.029,.01,.005);
 oval(jaw,0x30181c,0,.001,.001,.028,.009,.004);
 oval(jaw,0xffead4,0,.005,.004,.024,.003,.002);
 oval(head,hair,0,.179,-.014,.101*w,.068,.117,.03,.05,-.04,true);
 oval(head,hair,0,.135,-.067,.09,.087,.057);
 if(hero){
   for(let i=0;i<35;i++){
    let u=i*2.4,r=.016+.066*(i%5)/4;
    oval(head,hair,r*cos(u),.219+.015*sin(i*.739),r*sin(u)+.009,.023,.026,.036,-.63,-.23,.11)
   }
   for(let s of [-1,1]){
    oval(head,hair,s*.015,.057,.109,.017,.003,.003,0,s*.24,-s*.13)
   }
   
 }else if(n%3===2){
  for(let i=0;i<20;i++){
   const u=i*2.4,v=.036+.05*(i%5)/4;
   oval(head,hair,v*cos(u),.217+.025*sin(i*1.77),v*sin(u),.033,.04,.046,-.42,.2*i)
  }
 }else if(n%3===0){
  oval(head,hair,0,.213,.015,.097,.064,.112,-.38,0,.22,true);
  oval(head,hair,.015,.218,-.11,.046,.049,.048)
 }
 if(!hero&&n%5===0)oval(head,0x39261e,0,.016,.07,.052,.018,.026);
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
  oval(hand,keeper?0xf5efdd:skin,0,-.047,.008,keeper?.05:.031,keeper?.11:.054,keeper?.078:.046);
  if(hero||!keeper)for(let j=0;j<4;j++){
   oval(hand,skin,side*.008,-.111+j*.003,.04-j*.021,.013,.041-.003*j,.012,.02,0,.17*side)
  }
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
  const run=clamp(speed/6.8)*(1-dive),move=clamp(speed/.95)*(1-dive),swing=sin(phase*PI*2),stride=cos(phase*PI*2);
  const hit=p.hit,dt=hit?t-hit.time:100,weight=hit?.power||0;
  const back=bell((dt+.17)/.115)*weight,follow=bell((dt-.117)/.141)*weight;
  const set=keeper?p.ready||0:0;
  const hip=.909-.038*run-.031*move*cos(phase*PI*4)+.005*sin(t*4+id)-.13*set-.043*back;
  root.position.set(x,0,z);root.rotation.y=yaw;
  body.position.set(-.024*swing*move,mix(hip,.208,dive)+.21*sin(PI*dive),0);
  body.rotation.set(.025+run*.09,-.125*stride*move+.15*(follow-back),-dive*1.52-.028*move*swing);
  chest.rotation.set(.036+.16*run+.21*set+back*.16-.27*follow-.2*cheer,.29*stride*move+.48*(back-follow),-.03*swing*move-.105*follow);
  jaw.scale.y=.38+cheer*(.87+.27*sin(t*8));jaw.position.y=.047-.005*cheer;
  head.rotation.set(.02+.04*sin(phase*PI*2)-cheer*.14+.14*set+.14*dive+.145*follow,p.look*.68-chest.rotation.y*.7+cheer*.25*sin(t*3),-.5*chest.rotation.z);
  for(const {side,thigh,shin,foot} of legs){
   let u=(phase+(side>0?.5:0))%1;
   const support=.58-.35*run,length=mix(1.38,3.93,run);
   let a=clamp((u-support)/(1-support)),amp=length*support*.5;
   let f=(u<support?amp-length*u:-amp+2*amp*smooth(a)-.14*run*sin(a*2*PI));
   let lift=Math.sin(a*PI)*(.1+.35*run*(1-a)*1.6);
   if(keeper&&id===1&&t>9.09&&t<10.6){f*=-.74;lift*=.66}
   let ax=side*(.112+.135*set)-body.position.x;
   let ay=.094+move*lift,az=move*f+.028*side*(1-move),toe=move*(.15*run+.82*run*bell((a-.27)/.23))*sin(a*PI);
   if(id===110&&side===-1&&t>=6.84&&t<=8.84){
    const touch=smooth((t-6.84)/.23)*(1-smooth((t-8.61)/.23))*bell(Math.sin((phase+.04)*PI)/.36);
    ax=mix(ax,-.132/size-body.position.x,touch);
    az=mix(az,.676/size-.298,touch);ay=mix(ay,.117,touch);
    toe=mix(toe,-.046,touch)
   }
   if(side===-1&&hit){
    const bind=smooth((dt+.35)/.19)*(1-smooth((dt-.16)/.25));
    const strike=.615/size-.298;
    const drive=dt<0?mix(-.57*weight,strike,smooth((dt+.16)/.16)):mix(strike,.63*weight,smooth(dt/.14));
    const arc=dt<0?.4*back*(1-smooth((dt+.14)/.14)):.62*weight*smooth(dt/.16);
    az=mix(az,drive,bind);ay=mix(ay,.115+arc,bind);toe=mix(toe,.25*back-.37*follow,bind);ax=mix(ax,-.132/size-body.position.x,bind)
   }else if(side===1&&hit){
    let a=smooth((dt+.24)/.17)*(1-smooth((dt-.1)/.25));
    az=mix(az,.032,a);ay=mix(ay,.096,a);toe*=1-a
   }
   if(p.trap&&p.trap.side===side){
    const dt=t-p.trap.time,w=smooth((dt+.19)/.17)*(1-smooth((dt-.018)/.2));
    ax=mix(ax,side*.132/size-body.position.x,w);ay=mix(ay,.113,w);az=mix(az,.47/size-.297,w);toe=mix(toe,-.055,w)
   }
   if(set){az+=side*.113*set;ay=mix(ay,.095,set*.7)}
   if(dive){az=mix(az,side*.23,dive);ay=mix(ay,body.position.y-.77+.23*max(0,side),dive);ax=mix(ax,side*.11,dive)}
   // Knee pole in front of the thigh, with the ankle held in ground space during stance.
   delta.set(ax,ay-body.position.y,az);
   q.setFromEuler(body.rotation).invert();
   delta.applyQuaternion(q.clone().slerp(new T.Quaternion(),dive));delta.x-=side*.092;
   const d=clamp(delta.length(),.13,.872);dir.copy(delta).normalize();
   const along=(.439*.439-.434*.434+d*d)/(2*d);
   axis.set(0,0,1).addScaledVector(dir,-dir.z).normalize();
   knee.copy(dir).multiplyScalar(along).addScaledVector(axis,sqrt(max(0,.439*.439-along*along)));
   thigh.quaternion.setFromUnitVectors(down,knee.normalize());
   delta.copy(dir).multiplyScalar(d).addScaledVector(knee,-.439).normalize();
   shin.quaternion.setFromUnitVectors(down,delta).premultiply(q.copy(thigh.quaternion).invert());
   q.copy(thigh.quaternion).multiply(shin.quaternion);
   q.premultiply(body.quaternion.clone().slerp(new T.Quaternion(),dive));
   foot.rotation.set(toe,side*.09,0);foot.quaternion.premultiply(q.invert())
  }
  for(const {side,upper,fore,hand} of arms){
   const recovery=keeper&&t<16?smooth((t-9.98)/.63):0;
   const up=cheer*(.92+.06*Math.sin(t*4+side*1.7));
   let x=side*.78*move*stride*(keeper&&speed>1?-.72:1)+.22*run+.12-.34*set-side*.28*back;
   let spread=.15+run*.15+.43*set+.55*(follow+back)+.4*weight*bell(dt/.2);
   spread=mix(spread,2.19+.24*side+.48*smooth((t-12.3)/1.8)+.12*sin(t*6),up);
   spread=mix(spread,side>0?3.28:2.99-.37*recovery,dive);
   upper.rotation.set(mix(x,-.17,max(up,dive)),0,side*spread,'ZXY');
   fore.rotation.x=mix(-.35-.89*run-.39*set,-.15-.5*cheer*smooth((t-12.7)/1.5)-.59*recovery,max(up,dive));
   hand.rotation.x=-.09+.23*dive+.2*cheer*sin(t*4+side)
  }
 }
 return {id,root,pose,foot:legs[0].foot,legs,arms,chest,head,mesh}
}
