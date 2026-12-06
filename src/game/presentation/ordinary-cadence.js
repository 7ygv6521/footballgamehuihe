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
 const sorted=[...moving].sort((a,b)=>seedOf(a.id)-seedOf(b.id)||String(a.id).localeCompare(String(b.id)));
 const rankMap=new Map(sorted.map((row,index)=>[row.id,(index+.5)/Math.max(1,sorted.length)]));
 return rows.map(row=>{
  if(row.length<=.001)return {...row,start:0,arrival:0,seconds:0};
  const earliest=clamp(row.earliest,0,Math.max(0,duration-.015));
  const original=Math.max(.01,row.length/Math.max(.01,row.speed));
  if(row.ballCritical){
   const seconds=Math.min(original,Math.max(.015,duration-earliest));
   const arrival=clamp(earliest+seconds,earliest+.015,duration);
   return {...row,start:earliest,arrival,seconds:arrival-earliest};
  }
  const u=seedOf(row.id),rank=rankMap.get(row.id)??u;
  const maxJitter=row.runThrough?.10:.12;
  const startCap=Math.max(earliest,duration-original-(row.runThrough?.02:.06));
  const start=clamp(earliest+rank*maxJitter,earliest,startCap);
  const paceFactor=row.runThrough?(.90+u*.10):(.86+u*.14);
  const wanted=original/paceFactor;
  const maxFinish=row.runThrough?duration:Math.max(start+original,duration-.02-(1-rank)*.05);
  const seconds=clamp(wanted,Math.min(original,Math.max(.015,duration-start)),Math.max(.015,maxFinish-start));
  const arrival=clamp(start+seconds,start+.015,duration);
  return {...row,start,arrival,seconds:arrival-start};
 });
}

export function joinCompatibleRun(previous,current,{maxGap=.24,minDot=.68}={}){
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
