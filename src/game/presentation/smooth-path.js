// Presentation geometry only. The settled cells and their order remain the
// authority; each rounded corner stays inside its waypoint's own cell.
const length=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const quad=(a,c,b,t)=>mix(mix(a,c,t),mix(c,b,t),t);

export function buildSmoothPath(points,{cornerRadius=1.05,eraseLoops=false}={}){
 if(!points?.length)return {segments:[],length:0,start:null,end:null};
 if(eraseLoops){
  const settled=[];
  for(const point of points){
   const earlier=settled.findIndex(prior=>length(prior,point)<.05);
   if(earlier>=0)settled.length=earlier+1;
   else settled.push(point);
  }
  points=settled;
 }
 const segments=[];let cursor=points[0],total=0;
 const addLine=to=>{const distance=length(cursor,to);if(distance>.0001){segments.push({kind:'line',from:cursor,to,length:distance,start:total});total+=distance;}cursor=to;};
 for(let i=1;i<points.length-1;i++){
  const before=points[i-1],at=points[i],after=points[i+1],a=length(before,at),b=length(at,after);
  const cross=(at.x-before.x)*(after.y-at.y)-(at.y-before.y)*(after.x-at.x);
  if(a<.001||b<.001||Math.abs(cross)<a*b*.035){addLine(at);continue;}
  const trim=Math.min(cornerRadius,a*.22,b*.22),enter={x:at.x-(at.x-before.x)*trim/a,y:at.y-(at.y-before.y)*trim/a},leave={x:at.x+(after.x-at.x)*trim/b,y:at.y+(after.y-at.y)*trim/b};
  addLine(enter);
  const table=[0];let previous=enter,arc=0;
  for(let step=1;step<=12;step++){const q=quad(enter,at,leave,step/12);arc+=length(previous,q);table.push(arc);previous=q;}
  segments.push({kind:'bend',from:enter,control:at,to:leave,length:arc,start:total,table});total+=arc;cursor=leave;
 }
 addLine(points.at(-1));
 return {segments,length:total,start:points[0],end:points.at(-1)};
}

export function sampleSmoothPath(curve,distance){
 if(!curve?.start)return null;
 const d=Math.max(0,Math.min(curve.length,distance));
 for(const part of curve.segments){if(d>part.start+part.length+.00001)continue;
  const local=d-part.start;
  if(part.kind==='line')return mix(part.from,part.to,local/part.length);
  let i=1;while(i<part.table.length-1&&part.table[i]<local)i++;
  const before=part.table[i-1],after=part.table[i],t=((i-1)+(local-before)/Math.max(.00001,after-before))/12;
  return quad(part.from,part.control,part.to,t);
 }
 return curve.end;
}
