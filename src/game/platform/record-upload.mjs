// Resume at the last acknowledged ordinal. Repeating an unacknowledged ordinal uses the same match ID, key and digest.
export function createArchiveSync({list,read,getState,putState,newKey,encode,post}){
 let running=null;
 async function upload(){
  for(const row of await list()){
   let cursor=await getState(row.id);if(cursor?.done)continue;
   const r=await read(row.id);if(r.match.phase!=='end')continue;
   if(!cursor){cursor={key:await newKey(),header:false,events:0,preparations:0};await putState(row.id,cursor);}
   const {events,preparationRounds=[],...rest}=r;
   const send=async(kind,ordinal,value)=>{const result=await post(cursor.key,{id:row.id,kind,ordinal,revision:1,...await encode(value)});if(!result.saved)throw Error('云端未确认分段');};
   if(!cursor.header){await send('header',0,{...rest,eventCount:events.length,preparationCount:preparationRounds.length});cursor.header=true;await putState(row.id,cursor);}
   for(const [key,kind,rows] of [['events','event',events],['preparations','preparation',preparationRounds]]){
    while(cursor[key]<rows.length){await send(kind,cursor[key]+1,rows[cursor[key]]);cursor[key]++;await putState(row.id,cursor);}
   }
   if(!(await post(cursor.key,{id:row.id,action:'finalize'})).complete)throw Error('云端未确认完赛');
   cursor.done=true;await putState(row.id,cursor);
  }
 }
 return ()=>running??=(upload().finally(()=>{running=null;}));
}
