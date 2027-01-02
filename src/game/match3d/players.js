import * as T from 'three';
import {canvas,texture} from './field.js';
const {sin,cos,PI,max,min,abs,sqrt}=Math, V=(...a)=>new T.Vector3(...a),Y=V(0,1,0);
const clamp=(x,a=0,b=1)=>max(a,min(x,b)),mix=(x,y,t)=>x+(y-x)*t;
const smooth=x=>(x=clamp(x),x*x*(3-2*x));
const bell=x=>Math.exp(-x*x);

const GRID = 7, CELL = 292;

function shadeHex(hex, factor) {
  const c = new T.Color(hex);
  c.multiplyScalar(factor);
  return '#' + c.getHexString();
}

function hashUid(str) {
  let h = 2166136261 >>> 0;
  const s = String(str || '1');
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) % 997;
}

export function createKitContext(kits, squads, { lite = false, atlasSize = 1024, noShadow = false } = {}) {
  const sz = atlasSize === 512 ? 512 : 1024;
  const c = canvas(sz, sz), ctx = c.getContext('2d');
  ctx.scale(sz / 2048, sz / 2048);
  ctx.fillStyle = 'white'; ctx.fillRect(0, 0, CELL, CELL);

  const tileMap = [new Map(), new Map()];
  for (let side = 0; side < 2; side++) {
    const kit = kits[side];
    const list = (squads?.[side] || []).slice(0, 18);
    const baseTile = side === 0 ? 1 : 19;
    list.forEach((p, i) => {
      const tile = baseTile + i;
      tileMap[side].set(p.uid, tile);
      const col = tile % GRID, row = Math.floor(tile / GRID);
      ctx.save();
      ctx.translate(col * CELL, row * CELL);
      ctx.fillStyle = kit.ink;
      ctx.textAlign = 'center';
      ctx.font = '900 40px "PingFang SC","Microsoft YaHei",Arial,sans-serif';
      ctx.fillText(String(p.name || kit.code).slice(0, 4), CELL / 2, 46, CELL - 26);
      ctx.font = '900 220px Arial,sans-serif';
      ctx.fillText(String(p.num ?? (i + 1)), CELL / 2, 248, CELL - 24);
      ctx.restore();
    });
  }

  // Front chest artwork tiles: 37 = away, 38 = home, 39 = keeper
  for (const [tile, side, isGk] of [[37, 1, false], [38, 0, false], [39, 0, true]]) {
    const col = tile % GRID, row = Math.floor(tile / GRID);
    const kit = kits[side];
    ctx.save();
    ctx.translate(col * CELL, row * CELL);
    const ink = isGk ? '#102846' : kit.ink;
    const field = isGk ? '#172835' : kit.crest;
    if (!isGk) {
      ctx.fillStyle = kit.shirt;
      ctx.fillRect(0, 0, CELL - 4, CELL - 4);
      const stripes = kit.isLight
        ? [shadeHex(kit.shirt, 0.88), shadeHex(kit.shirt, 0.93), shadeHex(kit.shirt, 0.96)]
        : [shadeHex(kit.shirt, 0.80), shadeHex(kit.shirt, 0.88), shadeHex(kit.shirt, 0.95)];
      for (let j = 0; j < 3; j++) {
        const y = 10 + j * 30;
        ctx.fillStyle = stripes[j];
        ctx.beginPath();
        ctx.moveTo(0, y - 22); ctx.lineTo(CELL / 2, y + 20); ctx.lineTo(CELL, y - 22);
        ctx.lineTo(CELL, y - 4); ctx.lineTo(CELL / 2, y + 38); ctx.lineTo(0, y - 4);
        ctx.fill();
      }
    }
    ctx.textAlign = 'center'; ctx.fillStyle = ink;
    ctx.font = 'italic 900 46px Arial,sans-serif';
    ctx.fillText(kit.code || 'FC', CELL / 2, 148, CELL - 50);
    ctx.fillRect(CELL / 2 - 42, 158, 84, 4);
    ctx.translate(208, 48); ctx.scale(0.96, 0.96);
    ctx.beginPath();
    ctx.moveTo(-20, -19); ctx.lineTo(0, -24); ctx.lineTo(20, -19);
    ctx.lineTo(19, 4); ctx.quadraticCurveTo(18, 18, 0, 24); ctx.quadraticCurveTo(-18, 18, -19, 4); ctx.closePath();
    ctx.fillStyle = field; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ink; ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(-5, -10); ctx.lineTo(0, -2); ctx.lineTo(7, -13); ctx.lineTo(14, 6); ctx.lineTo(0, 1); ctx.fill();
    ctx.fillRect(-10, 10, 20, 2);
    ctx.restore();
  }
  const atlas = texture(c, false, { srgb: true, anisotropy: lite ? 1 : 2 });
  // Separate solid vertex-color body material (ZERO texture/alphaTest so players can never be discarded on mobile GPUs!)
  const bodyMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.83, side: T.DoubleSide });
  const printMat = new T.MeshStandardMaterial({ map: atlas, alphaTest: 0.48, vertexColors: true, roughness: 0.83, side: T.DoubleSide });
  // Alpha-free depth material avoids costly texture fetch + discard inside shadow-map pass on mobile TBDR GPUs
  const depthMat = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking });
  return { atlas, bodyMat, printMat, depthMat, kits, tileMap, lite: Boolean(lite), noShadow: Boolean(noShadow) };
}

const ellipsoid=new T.SphereGeometry(1,12,9),low=new T.SphereGeometry(1,8,6),tiny=new T.SphereGeometry(1,6,4);
const ellipsoidLite=new T.SphereGeometry(1,8,6),lowLite=new T.SphereGeometry(1,6,4),tinyLite=new T.SphereGeometry(1,5,3);

export function player(slotId, scene, inGoal, ctx, spec) {
  const lite = Boolean(ctx.lite);
  const seg = (k, minK = 6) => lite ? Math.max(minK, Math.round(k * 0.5)) : k;
  const side = slotId > 100 ? 1 : 0;
  const red = side === 1;
  const n = slotId % 100;
  const keeper = inGoal ?? (n === 1);
  const kit = ctx.kits[side];
  const uid = spec?.uid || String(slotId);
  const id = hashUid(uid);
  const hero = false;

  const shade = new T.Color(keeper ? kit.gk : kit.shirt).getHex();
  const trim = new T.Color(keeper ? '#122037' : kit.trim).getHex();
  const shorts = new T.Color(keeper ? '#122533' : kit.shorts).getHex();
  const socks = new T.Color(keeper ? kit.gk : kit.socks).getHex();
  const shoe=[0xffb216,0x101622,0xf4efcf,0xcce526,0x171e30,0xff4826][(id+1)%6];
  const hair=[0x211616,0x1a1618,0x66422c,0x131314,0x34211c,0x8c6740][(id*5)%6];
  const skin=[0xcd8356,0xa4613f,0x8e5236,0xe7ab7e,0xd09266,0x6e3b29,0xdca27b][(id*3)%7];
  const size=keeper?1.052:.96+((id*7)%10)*.009;
  const root=new T.Group(),bones=[];
  function joint(p,x=0,y=0,z=0){
    const b=new T.Bone();b.position.set(x,y,z);p.add(b);bones.push(b);return b;
  }
  const body=joint(root),chest=joint(body),head=joint(chest,0,.61,.018);
  const attr={position:[],normal:[],uv:[],skinIndex:[],skinWeight:[],color:[]},indices=[],printIndices=[],chestPrintSlots=new Set();
  function shape(parent,g,color,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0,patch=0){
    const mat=new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(sx,sy,sz));
    const norm=new T.Matrix3().getNormalMatrix(mat),bone=bones.indexOf(parent);
    const col=new T.Color(color),{position,normal,uv}=g.attributes,off=attr.position.length/3,temp=V();
    const targetIdx=patch?printIndices:indices;
    for(let i=0;i<position.count;i++){
      temp.fromBufferAttribute(position,i).applyMatrix4(mat);attr.position.push(temp.x,temp.y,temp.z);
      temp.fromBufferAttribute(normal,i).applyMatrix3(norm).normalize();attr.normal.push(temp.x,temp.y,temp.z);
      if(patch){
        const colIdx=patch%GRID,rowIdx=Math.floor(patch/GRID);
        attr.uv.push((colIdx*CELL+uv.getX(i)*(CELL-4))/2048,1-(rowIdx*CELL+(1-uv.getY(i))*(CELL-4))/2048);
      } else attr.uv.push(.024,.976);
      attr.skinIndex.push(bone,0,0,0);attr.skinWeight.push(1,0,0,0);
      attr.color.push(col.r,col.g,col.b);
    }
    if(g.index)for(const k of g.index.array)targetIdx.push(off+k);else for(let i=0;i<position.count;i++)targetIdx.push(off+i);
  }
  function oval(parent,color,x,y,z,a,b,c,rx=0,ry=0,rz=0,hi=false){
    const sph = lite
      ? (hi ? ellipsoidLite : max(a,b,c) < .047 ? tinyLite : lowLite)
      : (hi ? ellipsoid : max(a,b,c) < .047 ? tiny : low);
    shape(parent,sph,color,x,y,z,a,b,c,rx,ry,rz);
  }
  function tube(p,c,rings,K=12,tone=null){
    let points=[],ix=[];
    rings.forEach(([y,a,b,z=0,offset=0],j)=>{
      for(let i=0;i<K;i++){
        let t=i*2*PI/K;points.push(offset+a*sin(t),y,z+b*cos(t));
        if(j){let h=j*K+i,q=j*K+(i+1)%K;ix.push(h-K,q-K,h,q-K,q,h);}
      }
    });
    for(let j of [0,rings.length-1]){
      const start=points.length/3;
      points.push(...points.slice(j*K*3,(j+1)*K*3));
      for(let i=1;i<K-1;i++)ix.push(...(j?[start,start+i,start+i+1]:[start,start+i+1,start+i]));
    }
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(ix);g.computeVertexNormals();
    const base=attr.color.length;shape(p,g,c);
    if(tone)for(let i=0;i<points.length;i+=3){
      const gain=tone(points[i],points[i+1],points[i+2],(i/3)%K);
      for(let j=0;j<3;j++)attr.color[base+i+j]*=gain;
    }
  }
  oval(body,shorts,0,.006,-.008,.177,.116,.127);
  tube(body,shorts,[[-.062,.174,.125],[-.023,.181,.133],[.012,.177,.126]],seg(28,14));
  const K_J = lite ? 16 : 32;
  const K_J_HALF = K_J >> 1;
  const chestHalfSpan = lite ? 3 : 6;
  const jerseyStart=attr.position.length/3,jerseyFaces=indices.length;
  const jersey=[[.018,.19,.143],[.056,.19,.14],[.092,.173,.124],[.119,.18,.13],[.154,.167,.12],[.225,.158,.117],[.31,.182,.13],[.415,.211,.147,.008],[.485,.215,.13],[.521,.189,.112],[.54,.143,.101],[.543,.136,.099],[.548,.122,.096],[.552,.113,.093],[.562,.088,.084]];
  tube(chest,shade,jersey,K_J,(x,y,z,k)=>{
    const kScaled = lite ? k * 2 : k;
    const seam=abs(kScaled%16-8);
    return (seam<2?.66:seam===2?.9:1)*(.969+.045*cos(kScaled*4.6+y*31))*(.88+.12*smooth((y-.04)/.24));
  });
  if(!keeper){
    const tile=red?37:38,copy=new Map(),base=new T.Color(shade);
    const colIdx=tile%GRID,rowIdx=Math.floor(tile/GRID);
    for(let row=3;row<9;row++)for(let column=-chestHalfSpan;column<chestHalfSpan;column++){
      const start=jerseyFaces+6*(K_J*row+(column+K_J)%K_J);
      for(let ix=start;ix<start+6;ix++){
        const old=indices[ix];
        if(!copy.has(old)){
          const next=attr.position.length/3;
          const segment=(old-jerseyStart+K_J_HALF)%K_J-K_J_HALF;
          const u=segment/(chestHalfSpan*2)+.5,v=(attr.position[old*3+1]-.119)/.402;
          const shadeGain=base.r>.01?attr.color[old*3]/base.r:1;
          for(const [key,count] of [['position',3],['normal',3],['skinIndex',4],['skinWeight',4]]){
            const a=attr[key];a.push(...a.slice(old*count,(old+1)*count));
          }
          attr.uv.push((colIdx*CELL+4+(CELL-12)*u)/2048,1-(rowIdx*CELL+4+(CELL-12)*(1-v))/2048);
          attr.color.push(shadeGain,shadeGain,shadeGain);copy.set(old,next);
        }
        printIndices.push(copy.get(old));
        chestPrintSlots.add(ix);
      }
    }
  }
  tube(chest,skin,[[.515,.08,.079],[.603,.075,.073,.009],[.643,.071,.07,.018]],seg(18,10),(x,y,z)=>.91-.28*smooth((y-.57)/.05));
  const piping=new T.Color(shade).multiplyScalar(.55),band=new T.Color(trim);
  for(let k=jerseyStart+11*K_J;k<jerseyStart+jersey.length*K_J;k++){
    const c=k<jerseyStart+13*K_J?piping:band;
    attr.color[k*3]=c.r;attr.color[k*3+1]=c.g;attr.color[k*3+2]=c.b;
  }
  tube(chest,trim,[[.026,.193,.146],[.039,.193,.146]],K_J);
  function print(back,patch,tint){
    const surf=new T.PlaneGeometry(1,1,lite?6:14,lite?8:20),{position,uv}=surf.attributes;
    for(let j=0;j<position.count;j++){
      let y=(back?.15:.125)+uv.getY(j)*(back?.355:.393),t=(uv.getX(j)-.5)*(back?1.79:2.14);
      let i=jersey.findIndex(row=>row[0]>=y),a=jersey[i-1],b=jersey[i],w=(y-a[0])/(b[0]-a[0]);
      let x=(mix(a[1],b[1],w)+.003)*sin(t),z=(mix(a[2],b[2],w)+.003)*cos(t);
      position.setXYZ(j,back?-x:x,y,(back?-z:z)+mix(a[3]||0,b[3]||0,w));
    }
    surf.computeVertexNormals();shape(chest,surf,tint,0,0,0,1,1,1,0,0,0,patch);
  }
  const backTile = ctx.tileMap[side].get(uid) || (side === 0 ? 1 : 19);
  print(true, backTile, 0xffffff);
  if(keeper) print(false, 39, 0xffffff);
  // Shape the jaw and temples independently. Shadow below cheekbones and
 // stubble are colours on the skin itself, so they follow the head exactly.
 const jaw=joint(head,0,.047,.111);
 const w=.967+((id*19)%7)*.011,jawWidth=.912+((id*7)%5)*.034;
 const beard=hero?.51:[0,.08,.34,.63,.14,.26][(id*11)%6];
 const face=[[-.006,.038*jawWidth,.041,.054],[.006,.059*jawWidth,.063,.038],[.029,.078*jawWidth,.077,.028],
  [.051,.085*w,.086,.022],[.072,.09*w,.099,.011],[.088,.092*w,.104,.007],[.106,.092*w,.102,.006],
  [.119,.092*w,.105,.004],[.132,.093*w,.108,.003],[.159,.091*w,.104,-.001],[.178,.09*w,.098,-.003],
  [.213,.057,.066,-.014],[.225,.02,.02,-.018]];
 const K_F = lite ? 14 : 28;
 const faceFirst=attr.position.length/3;
 tube(head,skin,face,K_F,(x,y,z)=>{
  const cheek=abs(x)/.092;
  let stubble=1-beard*smooth((.04+.036*cheek-y)/.026);
  return stubble*(.78+.22*smooth((z+.005)/.08))*(1-.18*bell((y-.106)/.01)-.12*bell((y-.056)/.011))
 });
 // Skin beneath the hairline should never shine through the tapered nape.
 const under=new T.Color(hair).toArray();
 for(let k=0;k<face.length*K_F;k++){
  const i=(faceFirst+k)*3,v=cos(k%K_F*2*PI/K_F);
  const seam=.069+.054*smooth((v+.65)/.8)+.057*smooth((v-.11)/.64);
  const tint=smooth((attr.position[i+1]-seam+.016)/.018);
  for(let q=0;q<3;q++)attr.color[i+q]=mix(attr.color[i+q],under[q],tint)
 }
 // Nasal bridge blended into the bottom of the brow.
 oval(head,skin,0,.093,.11,.012,.032,.013,-.29,0,0,true);
 oval(head,skin,0,.076,.123,.011,.008,.009);
 const eyeLine=joint(head,0,.108,0);
 const eyeOffset=.032+((id*11)%5)*.0009;
 for(let s of [-1,1]){
  oval(head,skin,s*.091*w,.083,-.001,.015,.031,.019,-.18);
  oval(head,hair,s*eyeOffset,.124,.103,.023,.0045,.005,-.04,s*.37,s*(.098+.03*(id%4)));
  oval(eyeLine,0x40231d,s*eyeOffset,.002,.101,.017,.006,.004,0,s*.39,s*.08);
  oval(eyeLine,0xe8ded0,s*eyeOffset,.001,.103,.015,.0045,.004,0,s*.39,s*.08);
  oval(eyeLine,0x261e19,s*eyeOffset,.001,.106,.0055,.005,.004);
  if(!lite){
   oval(head,new T.Color(skin).multiplyScalar(.63),s*.102*w,.083,.005,.005,.018,.009,-.18);
   oval(head,skin,s*.011,.074,.119,.009,.006,.008);
   oval(head,0x633423,s*.009,.071,.124,.003,.002,.003);
   oval(eyeLine,0xeadac8,s*eyeOffset-.001,.003,.11,.0015,.0015,.0006)
  }
 }
 oval(jaw,0x713b2f,0,0,-.004,.028,.011,.006);
 if(!lite){
  oval(jaw,0x351a20,0,.001,-.001,.026,.009,.004);
  oval(jaw,0xffead4,0,.005,.002,.023,.003,.002);
  for(let s of [-1,1]){
   oval(jaw,0x663324,s*.024,.002,-.005,.007,.004,.003,0,s*.38,s*.34)
  }
 }
 // A continuous scalp with a low nape and a swept forehead. The silhouette,
 // part and highlight bands vary by player without separate hair objects.
 const style=hero?2:(id*5)%7,short=style===0||style===4;
 const direction=(id%2?1:-1),height=short?.002:style===1?.043:style===5?.029:.019;
 {
  const sectors=lite?14:28,levels=lite?5:9,points=[],ix=[],tones=[];
  for(let j=0;j<=levels;j++)for(let i=0;i<sectors;i++){
   const a=2*PI*i/sectors,u=sin(a),v=cos(a),f=j/levels;
   const line=.045+.049*smooth((v+.7)/.8)+.066*smooth((v-.13)/.64)-.005*cos(a*6);
   const part=bell((u+.48*direction)*9)*smooth(v)*.008;
   const lift=height*(.65+.35*v+.26*u*direction)-part;
   const taper=mix(1.51,1.16,smooth((v+.24)/1.04));
   const radius=(j===0?.885:1+.017*cos(8*a+f*3))*cos(f**taper*PI/2);
   const y=mix(line,.231+mix(lift,height*.53,smooth((f-.6)/.39)),sin(f*PI/2));
   const x=w*.098*radius*u+direction*height*f*f*.39;
   const z=-.009+.119*radius*v*(v>=0?1:.64+.36*smooth((y-.05)/.08))+(short?0:.012)*f*f;
   points.push(x,y,z);
   tones.push((.86+.17*cos(a*16-4*f)+.14*sin(7*a+f*2))*(.82+.5*f));
   if(j){let m=j*sectors+i,q=j*sectors+(i+1)%sectors;ix.push(m-sectors,q-sectors,m,q-sectors,q,m)}
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(ix);g.computeVertexNormals();
  const base=attr.color.length;
  shape(head,g,hair);
  tones.forEach((t,k)=>{for(let j=0;j<3;j++)attr.color[base+k*3+j]*=t})
 }
 if(style===2||style===6){
  const curls=lite?9:19;
  for(let i=0;i<curls;i++){
   const a=i*2.4,v=.082*sqrt((i+.3)/curls);
   oval(head,hair,v*cos(a),.242-.034*v/.082+.006*sin(i),v*sin(a)*1.12+.006,.023,.027,.029,-.35,.44*i)
  }
 }else if(!short){
  const lim=lite?2:3;
  for(let i=-lim;i<=lim;i++){
   const arc=i/lim;
   oval(head,hair,arc*.021,.222-.023*arc*arc,.025,.03,.022,.079,-.22,direction*.34,-.2,true)
  }
  if(style===3)oval(head,hair,0,.201,-.114,.045,.041,.049)
 }
 if(beard>.4&&!lite)for(let s of [-1,1]){
  oval(head,hair,s*.015,.058,.108,.016,.003,.002,0,s*.21,-s*.12)
 }
 const legs=[],arms=[];
 for(const side of [-1,1]){
  let thigh=joint(body,.092*side,0,0),shin=joint(thigh,0,-.439),foot=joint(shin,0,-.434);
  tube(thigh,skin,[[-.47,.058,.061],[-.373,.071,.078],[-.226,.087,.092],[-.1,.089,.098]],seg(12,7));
  tube(thigh,shorts,[[-.284,.101,.105],[-.252,.099,.105],[-.23,.098,.102],[-.17,.096,.11],[-.09,.1,.11],[-.032,.089,.083],[.012,.073,.059]],seg(18,10),
    (x,y,z)=>side*x>.091?.79:.97+.04*sin(x*124+y*5));
  tube(thigh,keeper||red?shade:0xe5ecfd,[[-.281,.104,.108],[-.27,.103,.107]],seg(18,10));
  tube(thigh,keeper?trim:red?0x901229:0x9cbbe4,[[-.269,.102,.107],[-.264,.101,.107]],seg(18,10));
  // Follow the outer edge of the shorts without a separate flat plane.
  const piping=new T.PlaneGeometry(1,1,lite?1:2,lite?2:4);
  const {position:edge,uv:st}=piping.attributes;
  for(let k=0;k<edge.count;k++){
   const v=st.getY(k),z=.027*(st.getX(k)-.5)*side;
   edge.setXYZ(k,side*(.103-.004*sin(v*PI)),mix(-.26,-.074,v),z)
  }
  piping.computeVertexNormals();shape(thigh,piping,keeper||red?shade:0xc6d9f9);
  oval(shin,skin,0,.001,.006,.063,.079,.064);
  tube(shin,socks,[[-.46,.037,.041],[-.393,.042,.045],[-.374,.04,.042],[-.359,.044,.047],[-.338,.041,.046],[-.22,.058,.06,-.01],[-.148,.064,.07,-.014],[-.089,.058,.063,-.002],[-.043,.058,.061]],seg(16,9),(x,y,z)=>.91+.09*smooth((z+.024)/.061));
  tube(shin,trim,[[-.089,.061,.067,-.003],[-.077,.061,.066,-.003]],seg(16,9));
  tube(shin,trim,[[-.068,.06,.065,-.003],[-.063,.06,.065,-.003]],seg(16,9));
  // A tapered boot upper, laces and a dark sole. Preserve the strike point.
  tube(foot,shoe,[[-.055,.047,.082,.018],[-.003,.046,.059,.009],[.017,.04,.045]],seg(12,7));
  tube(foot,0x273245,[[.009,.042,.049],[.014,.041,.048]],seg(12,7));
  oval(foot,shoe,0,-.029,.055,.06,.059,.136,.11,0,0,true);
  oval(foot,0x151923,0,-.069,.054,.061,.018,.136);
  if(!lite){
   for(let j=0;j<3;j++){
    oval(foot,0xeceadd,0,.031-j*.004,.052+.019*j,.026,.004,.004,.05,0,.06);
    oval(foot,0x212c36,side*.056,-.028,.027+j*.021,.005,.02-j*.003,.006,-.47)
   }
  }
  let upper=joint(chest,side*.206,.461),fore=joint(upper,0,-.316),hand=joint(fore,0,-.254);
  oval(upper,shade,0,-.054,0,.086,.124,.093);
  tube(upper,shade,[[-.183,.071,.078],[-.075,.081,.088],[.02,.07,.065]],seg(12,7));
  tube(upper,trim,[[-.184,.074,.08],[-.169,.074,.081]],seg(16,9));
  tube(upper,red?0x8e132e:0x102f64,[[-.168,.074,.081],[-.16,.075,.082]],seg(16,9));
  if(spec?.isCaptain&&side<0){
   tube(upper,0xfff3c4,[[-.155,.083,.090],[-.145,.084,.091]],seg(16,9));
   tube(upper,0xffca28,[[-.145,.084,.091],[-.129,.085,.092]],seg(16,9));
   tube(upper,0x0c1b33,[[-.129,.085,.092],[-.118,.085,.092]],seg(16,9));
   tube(upper,0xffca28,[[-.118,.085,.092],[-.102,.084,.091]],seg(16,9));
   tube(upper,0xfff3c4,[[-.102,.084,.091],[-.092,.083,.090]],seg(16,9));
  }
  tube(upper,skin,[[-.342,.043,.043],[-.25,.061,.062],[-.17,.058,.064]],seg(12,7));
  oval(fore,skin,0,0,0,.045,.046,.048);
  tube(fore,skin,[[-.266,.031,.031],[-.18,.041,.038],[-.07,.053,.053],[.014,.044,.044]],seg(12,7));
  if(keeper)tube(fore,shade,[[-.226,.041,.044],[-.181,.045,.045],[-.072,.057,.056],[.017,.047,.047]],seg(12,7));
  if(keeper||side===1)tube(fore,0xefefdf,[[-.27,.04,.04],[-.227,.039,.04]],seg(12,7));
  oval(hand,keeper?0xf5efdd:skin,0,-.047,.008,keeper?.05:.031,keeper?.11:.054,keeper?.078:.046);
  // Curl the fingers together at the knuckles, leaving the keeper's glove intact.
  const knuckles=keeper?null:joint(hand,side*.002,-.078,0);
  if(lite){
   const h=keeper?1.22:1;
   oval(knuckles||hand,keeper?0xf4f5e8:skin,side*(keeper?.008:.006),(-.104)*h+(keeper?0:.078),(.01)*h,.016*h,.038*h,.036*h,.02,0,.17*side);
  }else{
   for(let j=0;j<4;j++){
    const h=keeper?1.22:1;
    oval(knuckles||hand,keeper?0xf4f5e8:skin,side*(keeper?.008:.006),(-.109+j*.003)*h+(keeper?0:.078),(.04-j*.021)*h,.013*h,(.041-.003*j)*h,.012*h,.02,0,.17*side)
   }
  }
  if(keeper){
   oval(hand,0x142343,side*.041,-.055,.005,.011,.05,.049);
   oval(hand,0x87ebdc,side*.052,-.054,.005,.004,.011,.045,-.32)
  }
  oval(hand,keeper?0x1e3541:skin,-side*.018,-.05,.048,.021,.044,.02,-.58);
  legs.push({side,thigh,shin,foot});arms.push({side,upper,fore,hand,knuckles})
 }
 const geom=new T.BufferGeometry();
 for(let [key,x] of Object.entries(attr))geom.setAttribute(key,new (key==='skinIndex'?T.Uint16BufferAttribute:T.Float32BufferAttribute)(x,key==='uv'?2:key.startsWith('skin')?4:3));
 const solidIdx=chestPrintSlots.size?indices.filter((_,ix)=>!chestPrintSlots.has(ix)):indices;
 geom.setIndex([...solidIdx,...printIndices]);
 geom.addGroup(0,solidIdx.length,0);
 if(printIndices.length)geom.addGroup(solidIdx.length,printIndices.length,1);
 const mesh=new T.SkinnedMesh(geom,printIndices.length?[ctx.bodyMat,ctx.printMat]:ctx.bodyMat);
 mesh.frustumCulled=false;
 mesh.castShadow=!ctx.noShadow;
 mesh.receiveShadow=!ctx.noShadow;
 if(!ctx.noShadow&&ctx.depthMat)mesh.customDepthMaterial=ctx.depthMat;
 root.add(mesh);scene.add(root);
 // Geometry is already expressed in local joint coordinates.
 mesh.bind(new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),new T.Matrix4());
 let effSize=size*(ctx.playerScale||1);
 root.scale.setScalar(effSize);
 const q=new T.Quaternion(),down=V(0,-1,0),delta=V(),dir=V(),knee=V(),axis=V();
 function pose(p,t){
  const targetScale=size*(ctx.playerScale||1);
  if(abs(targetScale-effSize)>1e-3){effSize=targetScale;root.scale.setScalar(effSize);}
  const {x,z,yaw,speed,phase,cheer=0,dive=0}=p,diveSign=p.diveSign||1;
  const supportHand=p.getUp||0,guard=p.brace||0,sideOn=guard*(p.coverSide||1);
  const air=p.air||0,stretch=p.stretch||0,landed=p.landed||0;
  const run=clamp(speed/7.4)*(1-dive),move=clamp(speed/.85)*(1-dive)*(p.approach??1),swing=sin(phase*PI*2),stride=sin((.5*(.56-.34*run)-phase)*PI*2);
  const block=p.block,bt=block?t-block.time:1;
  const brace=block?smooth((bt+.27)/.2)*(1-smooth((bt-.035)/.31)):0;
  const recoil=brace*smooth(bt/.1);
  const intercept=p.trap?.kind==='intercept'?bell((t-p.trap.time)/.18):0;
  const ht=p.hit?.header?t-p.hit.time:1;
  const heading=smooth((ht+.25)/.22)*(1-smooth((ht-.02)/.235));
  const aerial=heading?smooth((p.hit.point.y/effSize-1.32)/.36):0;
  const stoopHead=heading?smooth((1.44-p.hit.point.y/effSize)/.40):0;
  const prep=bell((ht+.187)/.075),land=bell((ht-.208)/.08);
  const gather=smooth((ht+.32)/.18)*(1-smooth((ht-.14)/.204));
  const hit=p.hit?.header?null:p.hit,dt=hit?t-hit.time:100,weight=(hit?.power||0)*(hit?.mix??1);
  const back=bell((dt+.17)/.115)*weight,follow=bell((dt-.117)/.141)*weight;
  const strikeSide=hit?.side??p.contact?.side??-1;
  const set=keeper?p.ready||0:0;
  const brake=p.brake||0,bank=p.bank||0;
  const kd=p.knockdown||0,kr=p.knockRoll||0,ku=p.knockUp||0,ks=p.knockSide||1;
  const gkt=p.gkThrow?smooth((t-p.gkThrow.time+.28)/.16)*(1-smooth((t-p.gkThrow.time-.16)/.26)):0;
  // Athletic low center-of-gravity & dynamic forward sprint lean (distinctly separates urgent sprint from upright jog!)
  const hip=.906-.042*max(0,brake)-.022*abs(bank)-.052*run-.036*move*cos(phase*PI*4)+.006*sin(t*4.6+id)-.13*set-.043*back-.18*stoopHead;
  root.position.set(x,p.wallLift||0,z);root.rotation.y=yaw;
  body.position.set(-.028*swing*move+(p.sweep||0),mix(hip,.244,dive)+.21*sin(PI*dive)+max(air,aerial*.88)*(.072+.42*max(p.lift||0,aerial)),0);
  body.rotation.set(.032+run*.135+landed*.14+.32*stoopHead,+.125*stride*move+.15*(follow-back),-dive*1.535*diveSign-.034*move*swing);
  const scanAmt=p.scanning||0;
  const scanChest=p.scanChest||0;
  chest.rotation.set(.048+.23*run+.21*set-.143*brake+back*.16-.27*follow-.2*cheer-scanAmt*.08+.40*stoopHead,-.295*stride*move+.48*(back-follow)+scanAmt*scanChest*.36,-.036*swing*move-.105*follow-.195*bank);
  if(supportHand){
   // Roll the shoulders off the grass first. The trailing knee comes under the hip.
   body.position.y-=.145*supportHand*(1-dive);
   body.rotation.x+=.25*supportHand;chest.rotation.x+=.26*supportHand;
   chest.rotation.z+=diveSign*.17*supportHand
  }
  if(guard){
   body.position.y-=.105*guard;body.rotation.y+=sideOn*.2;
   chest.rotation.y+=.32*sideOn;chest.rotation.x+=.22*guard;chest.rotation.z-=.09*sideOn
  }
  const blink=bell(sin(t*1.056+id*2.25)/.066);
  eyeLine.scale.y=(1-.91*blink)*(1-.15*cheer);
  const shout=cheer*(p.scorer?1:.64)*(.7+.3*sin(t*5.3+id*2.2));
  jaw.scale.y=.28+.14*run+.99*shout;jaw.position.y=.047-.005*shout;
  jaw.scale.x=1+.09*cheer;
  const scanLift=scanAmt*.24;
  const lookGain=.70+scanAmt*.34;
  head.rotation.set(.02+.04*sin(phase*PI*2)-cheer*.14-scanLift+.14*set+.14*dive+.145*follow,(p.look||0)*lookGain+.13*bank-chest.rotation.y*.55+cheer*.22*sin(t*3+(p.scorer?0:id)),-.5*chest.rotation.z);
  // At rest keep an athletic, alert ready stance (slight knee bend + active scan instead of flat slouching).
  const calm=keeper?0:(1-smooth(speed/.85))*(1-max(cheer,guard,brace,gather,kd,p.stumble||0,p.wall||0,p.throwing||0,p.slide||0,p.contact?.weight||0,smooth((.44-abs(dt))/.27)));
  const rear=id%3===1||id%5===2?-1:1;
  const exhale=sin(t*(2.85+.07*(id%7))+id*2.38);
  if(calm>0){
   body.position.x+=calm*rear*(.028+.011*exhale);
   body.position.y-=calm*(.024+.006*exhale);
   chest.rotation.z-=.038*calm*rear;
   chest.rotation.y+=calm*(.095*rear+.055*exhale);
   chest.rotation.x+=calm*(.055+.022*exhale+.022*(id%3));
   head.rotation.y+=calm*(.135*sin(t*2.9+id*2.827)-.038*rear);
   head.rotation.x+=calm*(.035+.025*exhale)
  }
  // Players at the other end of a goal still react after stopping.
  const disappointment=p.concede||0, appeal=id%4===2?(p.ask||0):0;
  if(disappointment){
   const slump=id%4===0?1:id%4===3?.55:.19;
   chest.rotation.x+=disappointment*(slump*.26+.035*sin(t*3+id));
   chest.rotation.y+=disappointment*(id%2?-.19:.23);
   body.position.x+=.046*disappointment*(id%2?-1:1);
   head.rotation.x+=disappointment*slump*.55-.185*appeal;
   head.rotation.y+=disappointment*.33*sin(id+t*2.4)
  }
  if(p.trackSave){
   chest.rotation.y+=.26*p.trackSave;
   head.rotation.y+=.14*p.trackSave;
   head.rotation.x-=.11*abs(p.trackSave)
  }
  if(p.stumble&&kd<.35){
   const stMix=1-clamp(kd*2.2);
   const hurdle=p.hurdle||0,catchStep=p.catchStep||0,impSide=p.impactSide||1;
   chest.rotation.x+=p.stumble*.38*stMix;
   chest.rotation.z+=p.stumble*impSide*.24*stMix;
   body.position.y+=(.093*hurdle-.164*catchStep)*stMix;
   body.position.x-=.098*catchStep*impSide*stMix;
   chest.rotation.x+=.17*catchStep*stMix;
   chest.rotation.y-=.27*hurdle*impSide*stMix;
   head.rotation.x+=.19*p.stumble*stMix
  }
  // V8.4-C.10 #25: Slide-foul victim grass knockdown, side roll, and push-up recovery!
  if(kd>.01){
   body.position.y=mix(body.position.y,.245+.15*ku,kd);
   body.rotation.x=mix(body.rotation.x,1.16-.44*ku,kd);
   body.rotation.z+=ks*(.62*kd+.78*kr);
   chest.rotation.x+=.34*kd-.26*ku;
   head.rotation.x-=.24*kd;
  }
  if(gkt>.01){
   const gSide=p.gkThrow.side||-1,pre=t<p.gkThrow.time?-1:1;
   chest.rotation.y+=gSide*pre*(p.gkThrow.roll?.26:.42)*gkt;
   chest.rotation.x+=(p.gkThrow.roll?.36:.14)*gkt;
   body.position.y-=(p.gkThrow.roll?.12:.04)*gkt;
  }
  if(gather){
   // Gather for a contact at head height. Bend through a lower cross and land on staggered feet.
   body.position.y=mix(body.position.y,mix(.803,1.06,aerial),heading)-(.121*prep+.118*land)*gather;
   body.rotation.x=mix(body.rotation.x,.02,heading);
   chest.rotation.x=mix(chest.rotation.x,.118+.34*sin(ht*10)+.18*(1-aerial),heading)+.21*land;
   head.rotation.x+=heading*(.105+.25*sin(ht*14))-.16*prep;
   chest.rotation.y*=1-.8*heading;
   head.rotation.y*=1-.6*heading
  }
  // The upper-body contact is the shirt front at chest-local (0,.31,.13).
  // Squaring up before contact and recoiling after it keeps that point stable.
  if(brace){
   body.position.x*=1-brace;
   body.position.y=mix(body.position.y,block.limb==='chest'?.864:.821,brace);
   body.rotation.x*=1-brace;body.rotation.y*=1-brace;body.rotation.z*=1-brace;
   chest.rotation.x=mix(chest.rotation.x,block.limb==='chest'?-.19*recoil:.17,brace);
   chest.rotation.y*=1-brace;chest.rotation.z*=1-brace;
   head.rotation.x+=.1*brace
  }
  if(p.slide){
   const fold=p.fold||0;
   body.position.y=mix(body.position.y,.294,p.slide)-.075*fold;
   chest.rotation.x+=-.56*p.slide+.88*fold;
   chest.rotation.z+=p.leadLeg*.18*p.slide;
   head.rotation.x+=.28*p.slide-.22*fold
  }
  if(p.contact&&!dive){
   // Lower the centre of gravity near the end of the reaching leg.
   const c=p.contact,r=Math.hypot(c.x,c.z);
   body.position.y-=clamp((r-.46)*.32,0,.16)*c.weight
  }
  if(intercept){body.position.y-=.048*intercept;chest.rotation.x+=.13*intercept}
  if(p.throwing){
   const pull=p.heave||0,push=p.release||0;
   chest.rotation.x=mix(chest.rotation.x,-.20*pull+.24*push,p.throwing);
   body.position.y-=(.078*pull+.04*push)*p.throwing;
   head.rotation.x-=.16*pull;
  }
  if(p.openChest)chest.rotation.y+=p.openChest;
  const reachBody=(c,alpha,ox,oy,oz,range)=>{
   const delta=V(c.x/size,c.y/size,c.z/size).sub(body.position)
     .sub(V(ox,oy,oz).applyQuaternion(chest.quaternion).applyQuaternion(body.quaternion));
   const d=delta.length();
   if(d>range)body.position.addScaledVector(delta,alpha*(d-range)/d)
  };
  if(heading)reachBody(p.hit.point,heading,0,.77,.115,.136);
  if(p.gather)body.position.y-=.077*p.gather;
  if(brace&&block.point)reachBody(block.point,brace,0,.31,.13,.115);
  if(p.throwing){
   // A legal throw requires both feet down. Move clavicles, never lift the whole player.
   body.position.y=mix(body.position.y,.928-.094*(p.heave||0)*(1-smooth((p.saveY-1.45)/.46)),p.throwing);
   body.rotation.x=mix(body.rotation.x,.048,p.throwing)
  }
  const kneeSlide = p.scorer && cheer > 0.2 && p.celebKind === 0
    ? smooth(((p.celebrationTime || 0) - 0.55) / 0.26) * (1 - smooth(((p.celebrationTime || 0) - 1.95) / 0.34))
    : 0;
  const airplane = p.scorer && cheer > 0.2 && p.celebKind === 1 ? cheer : 0;
  if (kneeSlide > 0.01) {
    body.position.y = mix(body.position.y, 0.44, kneeSlide);
    body.rotation.x = mix(body.rotation.x, -0.34, kneeSlide);
    chest.rotation.x = mix(chest.rotation.x, -0.38, kneeSlide);
    head.rotation.x = mix(head.rotation.x, -0.24, kneeSlide);
  } else if (airplane > 0.01) {
    chest.rotation.x += 0.22 * airplane;
    chest.rotation.z += 0.14 * airplane * sin(t * 3.8);
  }
  // Lead with the upper glove on a high, wide parry. Place the shoulder
  // behind the contact and solve the wrist with the same fixed arm lengths.
  const parry=keeper&&!p.hold&&p.punch&&p.saveY>.68&&abs(p.saveX)>1.09;
  let palm,extend=0;
  if(p.punch||p.hold){
    const a=max(p.punch||0,p.hold||0,p.throwing||0);
    reachBody({x:p.saveX,y:p.saveY,z:p.saveZ},a,0,.461,0,.528);
    if(parry){
     const outward=V(diveSign,.12+.28*smooth((p.saveY-.88)/.82),.28).normalize();
     const shoulder=V(-diveSign*.206,.461,0).applyQuaternion(chest.quaternion).applyQuaternion(body.quaternion);
     const contact=V(p.saveX/size,p.saveY/size,p.saveZ/size);
     palm=contact.clone().addScaledVector(outward,-.174);
     extend=smooth((dive-.14)/.35);
     const center=contact.sub(shoulder).addScaledVector(outward,-.738);
     center.y=max(.235,center.y);
     body.position.lerp(center,extend*a)
    }
  }
  for(const {side,thigh,shin,foot} of legs){
   let u=(phase+(side>0?.5:0))%1;
   // Exact 1:1 match with world.mjs C.10.1 stride denominator (1.12 + 2.04*run) -> athletic cadence with zero foot-sliding!
   const support=.56-.34*run,length=mix(1.12,3.16,run);
   let a=clamp((u-support)/(1-support)),amp=length*support*.5;
   let f=(u<support?amp-length*u:-amp+2*amp*smooth(a)-.14*run*sin(a*2*PI));
   let lift=Math.sin(a*PI)*(.12+.42*run*(1-a)*1.6);
   if(p.withdraw){f*=1-1.77*p.withdraw;lift*=1-.56*p.withdraw}
   if(keeper&&p.backstep){f*=1-1.74*p.backstep;lift*=1-.34*p.backstep}
   let ax=side*(.112+.135*set)-body.position.x;
   let ay=.094+move*lift,az=move*f+.028*side*(1-move),toe=move*(.15*run+.82*run*bell((a-.27)/.23))*sin(a*PI);
   if(p.shuffle){
    const sideways=abs(p.shuffle);
    ax+=side*.058*sideways*move+clamp(f*.35*p.shuffle,-.12,.12)*move;
    az*=1-.86*sideways;ay=mix(ay,.095+move*lift*.39,sideways);toe*=1-.67*sideways
   }
   if(calm>0){
    az=mix(az,-side*rear*(.078+.024*(id%4)),calm);
    ax+=calm*side*(.018+.012*(id%3))
   }
   const plant=side<0?p.leftPlant:p.rightPlant;
   let turn=0;
   if(plant){
    const w=plant.weight;
    ax=mix(ax,plant.x/size-body.position.x,w);az=mix(az,plant.z/size,w);
    ay=mix(ay,.094/size,w);turn=plant.turn*w
   }
   if(p.pivot){
    const {arc,u}=p.pivot;
    const intensity=smooth((abs(arc)-.49)/1.15)*(1-smooth((speed-1.25)/1.25));
    const lead=side*arc>0;
    const first=clamp((u-(lead?0:.209))/.277);
    const second=clamp((u-(lead?.477:.723))/.277);
    const yawAtFoot=(lead?.351:.641)*smooth(first)+(lead?.649:.359)*smooth(second);
    const diff=clamp(arc*(yawAtFoot-smooth(u)),-1,1)*intensity;
    const raise=(sin(PI*first)+sin(PI*second))*intensity;
    const lateral=ax+body.position.x;
    ax=lateral*cos(diff)+az*sin(diff)-body.position.x;
    az=az*cos(diff)-lateral*sin(diff);
    turn+=diff;
    ay+=.092*raise;toe+=.21*raise
   }
   if(p.throwing){
    const plantWeight=p.throwing*(1-smooth(p.stepIn/.41));
    az=mix(az,.065*side,plantWeight);ay=mix(ay,.095,plantWeight);toe*=1-plantWeight
   }
   if(gather){
    const lead=side===strikeSide;
    const fly=heading*aerial;
    az=mix(az,(lead?.163:-.196)+(lead?-.075:-.172)*fly,gather);
    ay=mix(ay,.097+(lead?.163:.244)*fly,gather);
    toe=mix(toe,fly*(lead?.22:.64),gather);
    ax=mix(ax,side*(.132+.046*land),gather);
   }
   const dribSide = p.dribbleSide || -1;
   if(p.dribble&&side===dribSide){
    const touch=p.lockDrive?p.dribble:p.dribble*bell(Math.sin((phase+.04)*PI)/.36);
    ax=mix(ax,dribSide*.132/size-body.position.x,touch);
    az=mix(az,.676/size-.298,touch);ay=mix(ay,.117,touch);
    toe=mix(toe,-.046,touch)
   }
   if(side===strikeSide&&hit){
    const bind=(hit.mix??1)*smooth((dt+.35)/.19)*(1-smooth((dt-.16)/.23));
    const volley=hit.kind==='volley';
    const kStyle=hit.style||'push';
    const styleScale=kStyle==='push'?.78:kStyle==='chip'?.74:kStyle==='power'?1.10:1.0;
    const strike=(volley?.79:.615)/size-.298;
    const drive=dt<0?mix(-.57*weight*styleScale,strike,smooth((dt+.16)/.16)):mix(strike,.63*weight*styleScale,smooth(dt/.14));
    const arc=volley?mix(.515,.61,smooth(dt/.17))*smooth((dt+.22)/.22):dt<0?.4*back*styleScale*(1-smooth((dt+.14)/.14)):.62*weight*styleScale*smooth(dt/.16);
    // V8.4-C.10 #26: Distinct kick biomechanics — inside-foot push (+64° open foot), finesse wrap-around, deft chip scoop, and toe-down power drive!
    const styleToe=kStyle==='push'?-.06:kStyle==='chip'?-.34:kStyle==='power'?(.48*back+.24*follow):(.25*back-.37*follow);
    const styleAx=kStyle==='finesse'&&dt>-0.04?mix(side*.145,-side*.09,smooth((dt+.04)/.16)):side*.145;
    az=mix(az,drive,bind);ay=mix(ay,.115+arc,bind);toe=mix(toe,styleToe,bind);ax=mix(ax,styleAx/size-body.position.x,bind);
    if(kStyle==='push')turn=mix(turn,-side*1.12,bind);
    else if(kStyle==='finesse')turn=mix(turn,-side*.58,bind);
   }else if(side!==strikeSide&&hit){
    let a=(hit.mix??1)*smooth((dt+.24)/.17)*(1-smooth((dt-.1)/.25));
    az=mix(az,.032,a);ay=mix(ay,.096,a);toe*=1-a
   }
   if(p.trap&&p.trap.side===side){
    const dt=t-p.trap.time,w=smooth((dt+.19)/.17)*(1-smooth((dt-.018)/.2));
    ax=mix(ax,side*.132/size-body.position.x,w);ay=mix(ay,.113,w);az=mix(az,.47/size-.297,w);toe=mix(toe,-.055,w)
   }
   if(brace){
    const stop=block.limb==='foot'&&block.side===side;
    ax=mix(ax,side*(stop?.132:.18)/size-body.position.x,brace);
    az=mix(az,stop?.545/size-.297-.095*recoil:-.05,brace);
    ay=mix(ay,stop?.113:.094,brace);toe=mix(toe,stop?-.06:0,brace);turn*=1-brace
   }
   if(set){az+=side*.113*set;ay=mix(ay,.095,set*.7)}
   if(dive){
    const lower=side*diveSign>0;
    const fold=lower?.04+.18*landed:.22+.14*landed;
    az=mix(az,lower?-fold:fold,dive);
    ay=mix(ay,body.position.y-(lower?.84:.7)+.12*landed,dive);
    ax=mix(ax,side*(lower?.115:.205),dive)
   }
   if(supportHand){
    const w=supportHand*(1-dive);
    az=mix(az,side===diveSign?.18:-.38,w);
    ax=mix(ax,side*.199,w);ay=mix(ay,.1,w)
   }
   if(p.stumble&&kd<.35){
    const stMix=1-clamp(kd*2.2);
    const impSide=p.impactSide||1;
    const clipped=side===impSide;
    const step=(clipped?(p.hurdle||0):(p.catchStep||0))*stMix;
    az=mix(az,clipped?-.275:.247,step);
    ax=mix(ax,side*(clipped?.123:.21),step);
    ay=mix(ay,clipped?.413:.104,step);
    toe=mix(toe,clipped?.54:0,step)
   }
   if(kd>.01){
    az=mix(az,side===ks?-.24:.22,kd);
    ay=mix(ay,.15+.10*kr,kd);
    ax=mix(ax,side*.19,kd);
    toe=mix(toe,.28,kd);
   }
   if(p.slide){
    const extended=side===p.leadLeg,fold=p.fold||0;
    az=mix(az,extended?.78:.26,p.slide);
    az=mix(az,extended?.21:-.36,fold);
    ay=mix(ay,.108,p.slide);ay=mix(ay,.097,fold);
    ax=mix(ax,side*(extended?.174:.26),p.slide);toe*=1-p.slide
   }
   if(kneeSlide>0.01){
    az=mix(az,-.38,kneeSlide);
    ay=mix(ay,.11,kneeSlide);
    ax=mix(ax,side*.16,kneeSlide);
    toe=mix(toe,-.35,kneeSlide);
   }
   if(p.contact?.side===side&&p.contact.weight>0){
    const c=p.contact,w=c.weight;
    const angle=clamp(Math.atan2(c.x-side*.112,c.z),-1.36,1.36);
    ax=mix(ax,c.x/size-body.position.x-.276*sin(angle),w);
    az=mix(az,c.z/size-.276*cos(angle),w);
    ay=mix(ay,max(.096,c.y/size-.008),w);turn=mix(turn,angle,w);toe=mix(toe,-.025,w)
   }
   // Knee pole in front of the thigh, with the ankle held in ground space during stance.
   const legRoll=keeper?smooth((dive-.31)/.61):dive;
   delta.set(ax,ay-body.position.y,az);
   q.setFromEuler(body.rotation).invert();
   if(keeper&&dive){
    // Limit the heel and toe in world space after rotating a diving leg.
    // During a low block keep the studs planted and bend at the knee.
    const frame=new T.Quaternion().slerp(body.quaternion,legRoll);
    const boot=frame.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(toe,side*.09+turn,0)));
    delta.applyQuaternion(frame);
    const low=Math.min(...[-.05,.155].map(z=>V(0,-.087,z).applyQuaternion(boot).y));
    const minY=max(.056,-low+.009)-body.position.y;
    if(delta.y<minY){
     delta.z+=.115*(1-legRoll)*(side===diveSign?-1:1)*smooth((minY-delta.y)/.076);
     delta.y=minY
    }
    delta.applyQuaternion(q)
   }else delta.applyQuaternion(q.clone().slerp(new T.Quaternion(),legRoll));
   delta.x-=side*.092;
   const d=clamp(delta.length(),.13,.872);dir.copy(delta).normalize();
   const along=(.439*.439-.434*.434+d*d)/(2*d);
   axis.set(0,0,1).addScaledVector(dir,-dir.z);
   if(axis.lengthSq()<1e-6)axis.set(1,0,0);else axis.normalize();
   knee.copy(dir).multiplyScalar(along).addScaledVector(axis,sqrt(max(0,.439*.439-along*along)));
   thigh.quaternion.setFromUnitVectors(down,knee.normalize());
   delta.copy(dir).multiplyScalar(d).addScaledVector(knee,-.439).normalize();
   shin.quaternion.setFromUnitVectors(down,delta).premultiply(q.copy(thigh.quaternion).invert());
   q.copy(thigh.quaternion).multiply(shin.quaternion);
   q.premultiply(body.quaternion.clone().slerp(new T.Quaternion(),legRoll));
   foot.rotation.set(toe,side*.09+turn,0);foot.quaternion.premultiply(q.invert())
  }
  for(const {side,upper,fore,hand,knuckles} of arms){
   const recovery=keeper?(p.recovery??(t<16?smooth((t-9.98)/.63):0)):0,celebrationTime=p.celebrationTime??(t-10.92);
   const signal=side===(id%2?-1:1);
   const wave=cheer&&!p.scorer?cheer*smooth((celebrationTime-.28-(id*7%9)*.135)/.54)*(id%3===1?.05:id%3===0?.86:1):0;
   const style=p.scorer&&p.celebKind!=null?p.celebKind:(id+Math.round((t-celebrationTime)*50))%3;
   // The two-arm salute resolves into a bent-elbow pump. Stagger the arms
   // so a side view still reads the expression, with the far hand held high.
   const pull=p.scorer&&style===2?smooth((celebrationTime-(side>0?1.13:1.83))/.58):0;
   const saluteArm=style===0?0.96:style===1?0.92:1-.77*pull;
   const up=p.scorer?cheer*saluteArm*(.96+.035*sin(t*4+side*1.7)):wave*(signal?.99:.05);
   const pump=.5+.5*sin(7.1*celebrationTime+id*2.4);
   let x=-side*(.64+.44*run)*move*stride*(keeper?1-1.72*(p.backstep||0):1)+.28*run+.12-.34*set-side*.28*back;
   let spread=.16+run*.18+.43*set+.55*(follow+back)+.4*weight*bell(dt/.2);
   x=mix(x,-.36,brace);spread=mix(spread,.48+.18*recoil,brace);
   if(gather){
    x=mix(x,-.12+side*.32+.59*(prep-land)+.24*sin(ht*11),gather);
    spread=mix(spread,.44+heading*(.57+side*.18)+.21*land,gather)
   }
   const salute=p.scorer?(style===1?1.52+.08*sin(4*t+side):style===0?2.05+.15*sin(6*t+side):2.19+.21*side+.75*smooth((celebrationTime-.83)/1.24)+.12*sin(t*6+side)):2.81+.27*pump;
   spread=mix(spread,salute,up);
   if(wave&&signal)spread+=wave*.48;
   // A low kneeling save needs a small counterweight, not a full lateral swing.
   const spreadWeight=keeper?dive*(.41+.59*smooth((dive-.46)/.37)):dive;
   if(p.trackSave&&side!==diveSign){
    x-=.32*abs(p.trackSave);
    spread+=.08*abs(p.trackSave)
   }
   spread=mix(spread,side*diveSign>0?3.28:2.99-.37*recovery,spreadWeight);
   if(guard){
    x=mix(x,-.28,guard);spread=mix(spread,.052,guard)
   }
   if(stretch){
     // Send both hands along the flight. The outside arm trails and then braces.
     const low=side*diveSign>0;
     const angle=dive*1.535+(low?1.6:1.3);
     spread=mix(spread,low?angle:2*PI-angle,stretch);
   }
   if(supportHand){
    const low=side*diveSign>0;
    spread=mix(spread,low?dive*1.5+.17:.51,supportHand);
    if(!low)x-=.32*supportHand
   }
   upper.rotation.set(mix(x,-.17,max(up,dive))-.18*stretch,0,side*spread,'ZXY');
   fore.rotation.set(mix(-.35-.89*run-.39*set,-.19-(p.scorer?.31+.15*pump:1.16-.57*pump)*cheer-.59*recovery,max(up,dive)),0,0);
   if(pull){
    const swing=sin(celebrationTime*8+side*1.57);
    upper.rotation.x=mix(upper.rotation.x,.08+.62*swing,pull);
    upper.rotation.z=mix(upper.rotation.z,side*(.28+.064*swing),pull);
    fore.rotation.x=mix(fore.rotation.x,-1.54+.28*swing-.13*pump,pull)
   }
   if(supportHand)fore.rotation.x=mix(fore.rotation.x,side===diveSign?-.3:-.98,supportHand);
   const protest=(p.question||0)*(side===(p.impactSide||1)?.66:1)+(p.protest||0)*(1-(p.slide||0))*.74;
   upper.rotation.z+=side*(.8*(p.stumble||0)+.89*protest);
   upper.rotation.x-=.33*protest;fore.rotation.x-=.74*protest;
   if(appeal){upper.rotation.z+=side*appeal*(signal?.87:.38);fore.rotation.x-=.65*appeal}
   if(kd>.01){
    upper.rotation.x=mix(upper.rotation.x,-.82-.34*ku,kd);
    upper.rotation.z=mix(upper.rotation.z,side*(.92-.32*ku),kd);
    fore.rotation.x=mix(fore.rotation.x,-.60-.44*ku,kd);
   }
   if(gkt>.01&&side===(p.gkThrow.side||-1)){
    const pre=t<p.gkThrow.time;
    if(p.gkThrow.roll){
     upper.rotation.x=mix(upper.rotation.x,pre?.72:-.94,gkt);
     upper.rotation.z=mix(upper.rotation.z,side*.28,gkt);
     fore.rotation.x=mix(fore.rotation.x,-.16,gkt);
    }else{
     upper.rotation.z=mix(upper.rotation.z,side*(pre?2.42:1.12),gkt);
     upper.rotation.x=mix(upper.rotation.x,pre?-.42:-1.52,gkt);
     fore.rotation.x=mix(fore.rotation.x,-.22,gkt);
    }
   }
   if(calm>0){
    upper.rotation.x+=calm*(side*rear*.19-.072*exhale);
    upper.rotation.z+=side*calm*(.06+.029*(id%4));
    fore.rotation.x-=calm*(.12+.118*(id%3))*(side===rear?1:.48)
   }
   if(p.flag&&side===p.signalSide){
    upper.rotation.z=mix(upper.rotation.z,side*2.79,p.flag);
    upper.rotation.x=mix(upper.rotation.x,-.19,p.flag);
    fore.rotation.x=mix(fore.rotation.x,-.12,p.flag);
    fore.rotation.z=side*.18*p.flag
   }
   if(p.wall){
    const fold=p.wall*(1-.41*recoil);
    upper.rotation.x=mix(upper.rotation.x,-.36,fold);
    upper.rotation.z=mix(upper.rotation.z,-side*.095,fold);
    fore.rotation.x=mix(fore.rotation.x,-.34,fold);
    fore.rotation.z=-side*.55*fold
   }
   if(guard)fore.rotation.x=mix(fore.rotation.x,-1.18,guard);
   if(stretch)fore.rotation.x=mix(fore.rotation.x,-.105,stretch);
   hand.rotation.set(-.09+.23*dive+.2*cheer*sin(t*4+side),0,0);
   if(knuckles){
    const grip=pull*cheer;
    knuckles.rotation.z=-side*1.95*grip;
    hand.rotation.y=side*.28*grip;
    hand.rotation.z=-side*.15*grip
   }
   // Two-link catch. Work in the keeper's chest frame, leave the glove bones at full length.
   // An empty-handed dive uses the same elbow chain as a catch. Keep the
   // lower wrist and the palm above the turf even as the chest rolls down.
   const braceSlide=p.slide&&side===-p.leadLeg?p.slide:0;
   const plant=braceSlide|| (side===diveSign&&keeper&&!p.hold&&!p.punch?max(supportHand,landed):0);
   upper.position.y=.461+(p.throwing||0)*.096*smooth(((p.saveY||0)-1.47)/.39);
   const reach=max(p.hold||0,p.punch||0,p.throwing||0,plant);
   if((keeper||p.throwing||braceSlide)&&reach>0&&gkt<.1){
    const sx=p.saveX||0,sy=p.saveY??1.0,sz=p.saveZ||0;
    const local=V(sx/effSize+side*.12,sy/effSize+(p.throwing?-.074:.058),sz/effSize);
    const lead=parry&&side===-diveSign;
    if(lead&&palm)local.lerp(palm,extend);
    if(parry&&!lead){
     const anchor=upper.position.clone().applyQuaternion(chest.quaternion).applyQuaternion(body.quaternion).add(body.position);
     anchor.x+=side*.32;anchor.z+=.34;anchor.y=max(.15,anchor.y-.14);
     local.lerp(anchor,extend)
    }
    if(plant){
     const shoulder=upper.position.clone().applyQuaternion(chest.quaternion).applyQuaternion(body.quaternion).add(body.position);
     if(braceSlide)local.set(shoulder.x+side*.144,.14,shoulder.z-.08+.26*(p.fold||0));
     else local.set(shoulder.x+side*mix(.49,.12,supportHand),.163,shoulder.z+mix(.08,.21,supportHand))
    }
    local.sub(body.position).applyQuaternion(body.quaternion.clone().invert()).applyQuaternion(chest.quaternion.clone().invert()).sub(upper.position);
    const rawLen=local.length();
    const len=clamp(rawLen,.1,.569),aim=rawLen>1e-5?local.normalize():V(0,-1,0);
    const mid=(.316*.316-.254*.254+len*len)/(2*len);
    const pole=plant?V(side*.43,.68,-.58):p.throwing?V(side*.63,.36,-.61):V(side*.53,-1,-.43);
    pole.addScaledVector(aim,-pole.dot(aim));
    if(pole.lengthSq()<1e-6)pole.set(side,0,0);else pole.normalize();
    const elbow=aim.clone().multiplyScalar(mid).addScaledVector(pole,sqrt(max(0,.316*.316-mid*mid)));
    const upQ=new T.Quaternion().setFromUnitVectors(down,elbow.clone().normalize());
    const foreQ=new T.Quaternion().setFromUnitVectors(down,aim.multiplyScalar(len).sub(elbow).normalize());
    const handQ=body.quaternion.clone().multiply(chest.quaternion).multiply(foreQ).invert();
    upper.quaternion.slerp(upQ,reach);
    fore.quaternion.slerp(upQ.clone().invert().multiply(foreQ),reach);
    if(plant)handQ.multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-1.23));
    if(p.throwing)handQ.multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-3.06));
    if(lead)handQ.slerp(new T.Quaternion(),extend);
    hand.quaternion.slerp(handQ,reach)
   }
  }
  // Final safety guard: never allow any NaN bone transform to make a player vanish!
  if(!Number.isFinite(body.position.x)||!Number.isFinite(body.position.y)||!Number.isFinite(body.position.z)){
   body.position.set(0,.9,0);
  }
  for(let bi=0;bi<bones.length;bi++){
   const b=bones[bi];
   if(!Number.isFinite(b.quaternion.x)||!Number.isFinite(b.quaternion.y)||!Number.isFinite(b.quaternion.z)||!Number.isFinite(b.quaternion.w)){
    b.quaternion.identity();
   }
  }
 }
 return {id,root,pose,foot:legs[0].foot,legs,arms,chest,head,mesh}
}
