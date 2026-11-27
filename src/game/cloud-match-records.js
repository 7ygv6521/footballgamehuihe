import {encodeRecord} from './records/codec.js';
// Memory is only an upload buffer; durable history is in the cloud, never localStorage.
export function createCloudMatchRecords(onStatus,{endpoint='/api/matches-v2',fetcher=(...a)=>fetch(...a),delay=250}={}){
 const pending=new Map(),keys=new Map(),acknowledged=new Map();let busy=false,timer,revision=0,lastError=null;
 const notice=text=>onStatus?.(text);
 function enqueue(record,urgent=false){if(record.match.phase==='setup'&&!record.events.length)return;const id=record.projectRecordId;if(acknowledged.get(id)?.complete)return;if(!keys.has(id))keys.set(id,crypto.randomUUID());
  const {events,preparationRounds=[],...rest}=record,header=JSON.parse(JSON.stringify({...rest,eventCount:events.length,preparationCount:preparationRounds.length}));
  pending.set(id,{header,events:[...events],preparations:[...preparationRounds],revision:++revision});notice(`云端同步中 · ${events.length} 个行动`);clearTimeout(timer);timer=setTimeout(flush,urgent?0:delay);
 }
 async function post(id,payload){const response=await fetcher(endpoint,{method:'POST',headers:{'Content-Type':'application/json','X-Match-Write-Key':keys.get(id)},signal:AbortSignal.timeout(15000),body:JSON.stringify({id,...payload})});const r=await response.json();if(!response.ok||!r.saved){const e=Error(r.error||'云端未确认');e.status=response.status;e.matchId=id;throw e;}return r;}
 async function flush(){if(busy||!pending.size)return;clearTimeout(timer);timer=null;busy=true;let retry=false;
  try{for(const [id,snapshot]of [...pending]){const ack=acknowledged.get(id)||{events:0,preparations:0};
   await post(id,{kind:'header',ordinal:0,revision:snapshot.revision,...await encodeRecord(snapshot.header)});
   for(let i=ack.events;i<snapshot.events.length;i++){await post(id,{kind:'event',ordinal:i+1,revision:snapshot.revision,...await encodeRecord(snapshot.events[i])});ack.events=i+1;acknowledged.set(id,ack);notice(`云端同步中 · 已确认 ${ack.events}/${snapshot.events.length} 个行动`);}
   for(let i=ack.preparations;i<snapshot.preparations.length;i++){await post(id,{kind:'preparation',ordinal:i+1,revision:snapshot.revision,...await encodeRecord(snapshot.preparations[i])});ack.preparations=i+1;acknowledged.set(id,ack);}
   let complete=false;if(snapshot.header.match.phase==='end'){const r=await post(id,{action:'finalize'});if(!r.complete)throw Error('分段尚未全部确认');complete=true;ack.complete=true;acknowledged.set(id,ack);}
   if(complete||pending.get(id)===snapshot)pending.delete(id);
   notice(pending.size?`云端同步中 · 已确认 ${ack.events} 个行动`:`云端已保存 ${ack.events} 个行动${complete?' · 完整比赛已验证':''}`);lastError=null;
  }}catch(e){lastError=e.message;if(e.status===410&&e.matchId)pending.delete(e.matchId);retry=true;notice(`云端尚未保存完成：${e.message} · 联网后重试`);}
  finally{busy=false;if(pending.size){clearTimeout(timer);timer=setTimeout(flush,retry?2500:0);}}
 }
 globalThis.addEventListener?.('online',flush);globalThis.document?.addEventListener?.('visibilitychange',()=>{if(document.visibilityState==='hidden')flush();});
 return {enqueue,flush,pendingCount:()=>pending.size,status:()=>({pending:pending.size,busy,error:lastError})};
}
