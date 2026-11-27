// The result and the grid path have already been settled. These helpers only
// choose when the approved path is drawn inside an action slot.
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));

function seedOf(value){
 let hash=2166136261;
 for(const char of String(value)){hash=Math.imul(hash^char.charCodeAt(0),16777619)>>>0;}
 return hash/4294967296;
}

export function fitOrdinaryCadence(rows,duration){
 const moving=rows.filter(row=>row.length>.001);
 const lateRuns=moving.filter(row=>row.runThrough).length;
 const soft=moving.filter(row=>!row.runThrough&&!row.ballCritical);
 // Leave the very end mostly to actual forward runs. Spreading everyone's
 // finish into the last quarter-second recreates a synchronized team stop.
 const lastMargin=lateRuns>=3?.34:lateRuns===2?.27:.18;
 const span=Math.min(.88,Math.max(.28,duration*.48));
 const sorted=[...soft].sort((a,b)=>seedOf(a.id)-seedOf(b.id)||String(a.id).localeCompare(String(b.id)));
 const softTargets=new Map(sorted.map((row,index)=>{
  const fraction=(index+.5)/sorted.length;
  return [row.id,clamp(duration-span+fraction*(span-lastMargin),.02,duration-.04)];
 }));
 return rows.map(row=>{
  if(row.length<=.001)return {...row,start:0,arrival:0,seconds:0};
  const earliest=clamp(row.earliest,0,Math.max(0,duration-.015));
  const original=Math.max(.01,row.length/Math.max(.01,row.speed));
  const allowedSoftSeconds=Math.max(original,duration-lastMargin-earliest);
  const wanted=row.ballCritical?original:row.runThrough?original/.90:Math.min(original/.80,allowedSoftSeconds);
  const seconds=Math.min(wanted,Math.max(.015,duration-earliest));
  const floor=earliest+seconds;
  const target=row.runThrough?duration:row.ballCritical?floor:Math.max(floor,softTargets.get(row.id)??floor);
  const arrival=clamp(target,earliest+.015,duration);
  const start=Math.max(earliest,arrival-seconds);
  return {...row,start,arrival,seconds:arrival-start};
 });
}

export function joinCompatibleRun(previous,current,{maxGap=.19,minDot=.72}={}){
 if(!previous||!current||!previous.length||!current.length)return false;
 if(previous.duration-previous.arrival>maxGap||current.start<=.015)return false;
 const a=previous.path,b=current.path;
 if(a?.length<2||b?.length<2)return false;
 const from=a.at(-2),mid=a.at(-1),entry=b[0],to=b[1];
 if(Math.hypot(mid.x-entry.x,mid.y-entry.y)>.32)return false;
 const ax=mid.x-from.x,ay=mid.y-from.y,bx=to.x-entry.x,by=to.y-entry.y;
 const lengths=Math.hypot(ax,ay)*Math.hypot(bx,by);
 return lengths>.001&&(ax*bx+ay*by)/lengths>=minDot;
}
