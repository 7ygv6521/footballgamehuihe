// The legacy localStorage keys remain read-only migration sources.
// Cache only committed bytes. A writer rechecks the version inside the same
// IndexedDB transaction that replaces a slot and its recovery point.
const name='football-v67-careers', bucket='snapshots';
const cache=new Map(), listeners=new Set();
let connection, channel, queue=Promise.resolve();
export function serial(job){
 const result=queue.then(job);
 queue=result.catch(()=>{});
 return result;
}
function connect(){
 if(!connection)connection=new Promise((resolve,reject)=>{
  const request=indexedDB.open(name,1);
  request.onupgradeneeded=()=>request.result.createObjectStore(bucket);
  request.onerror=()=>reject(request.error);
  request.onsuccess=()=>{
   const db=request.result;
   db.onversionchange=()=>{db.close();connection=null};
   db.onclose=()=>{connection=null};
   resolve(db);
  };
 }).catch(e=>{connection=null;throw e});
 return connection;
}
async function transact(mode,run){
 const db=await connect();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(bucket,mode);
  let value,problem;
  tx.oncomplete=()=>resolve(value);
  tx.onabort=()=>reject(problem||tx.error||Error('写入中断'));
  function abort(e){problem=e;tx.abort()}
  try{run(tx.objectStore(bucket),v=>{value=v},abort)}
  catch(e){abort(e)}
 });
}
function lookup(key){
 return transact('readonly',(store,done)=>{
  const req=store.get(key);
  req.onsuccess=()=>done(req.result);
 });
}
async function unpack(record){
 if(record.format==='text'&&typeof record.data==='string')return record.data;
 if(record.format!=='gzip'||!globalThis.DecompressionStream)throw Error('请使用支持 gzip 的浏览器读取此存档');
 return new Response(new Blob([record.data]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
}
async function pack(raw){
 const version=crypto.randomUUID?.()||crypto.getRandomValues(new Uint32Array(4)).join('-');
 if(globalThis.CompressionStream&&globalThis.DecompressionStream){
  const data=await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
  const record={version,format:'gzip',data};
  if(await unpack(record)===raw)return record;
 }
 return {version,format:'text',data:raw};
}
export const legacy=key=>localStorage.getItem(key);
export function contents(key){
 const entry=cache.get(key);
 if(!entry)return legacy(key);
 if(entry.error)throw entry.error;
 return entry.raw;
}
export async function refresh(key){
 let record=await lookup(key);
 const old=cache.get(key);
 if(!record){
  const raw=legacy(key);
  if(raw===null){
   cache.set(key,{raw:null});
   return !old||old.raw!==null;
  }
  const initial=await pack(raw);
  // Another window may have completed migration while we compressed.
  await transact('readwrite',store=>{
   const req=store.get(key);
   req.onsuccess=()=>{if(!req.result)store.add(initial,key)};
  });
  record=await lookup(key);
 }
 if(!record?.version)throw Error('存档索引不完整，请导出原始文件');
 if(old?.record?.version===record.version)return false;
 let raw;
 try{raw=await unpack(record)}
 catch(e){cache.set(key,{error:e});throw e}
 cache.set(key,{record,raw});
 return true;
}
export function prepare(keys){
 // Match tabs also send updates, even though they don't subscribe to them.
 openChannel();
 return serial(async()=>{
  const results=await Promise.allSettled(keys.map(refresh));
  results.forEach((r,i)=>{
   // Never mistake a temporarily unavailable database for an empty slot
   // or offer an older localStorage copy as the latest career.
   if(r.status==='rejected'&&!cache.has(keys[i]))cache.set(keys[i],{error:r.reason});
  });
  return results.some(t=>t.status==='rejected')?'部分存档无法读取或迁移。原文件已保留，请导出备份并检查浏览器存储权限和空间。':'';
 });
}
export async function replace(key,raw,backup){
 const old=cache.get(key),record=await pack(raw);
 await transact('readwrite',(store,done,abort)=>{
  const req=store.get(key);
  req.onsuccess=()=>{
   if(req.result?.version!==old?.record?.version){
    abort(Error('另一页面已修改此存档，请刷新后继续'));return;
   }
   if(backup)store.put(old.record,backup);
   store.put(record,key);
  };
 });
 if(backup)cache.set(backup,old);
 cache.set(key,{record,raw});
 try{channel?.postMessage({key,backup})}catch{}
}
function openChannel(){
 if(!channel&&globalThis.BroadcastChannel&&globalThis.window)try{
  channel=new BroadcastChannel(name);
  channel.onmessage=()=>listeners.forEach(fn=>fn());
 }catch{} // Focus and pageshow still refresh in restricted contexts.
}
export function observe(notify){
 openChannel();
 listeners.add(notify);
}
