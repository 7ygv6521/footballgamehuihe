// Bounded migration of existing real games. Old source records remain readable.
import {saveUnit,finalize,validId,RecordError} from './store';
import {encodeRecord} from '../../src/game/records/codec.js';
export async function legacyCandidates(db:any){const r=await db.prepare("SELECT a.id,a.game_version,a.updated_at,a.event_count,a.score_json FROM (SELECT * FROM match_archives WHERE status='complete' ORDER BY updated_at DESC,id DESC LIMIT 5) a LEFT JOIN match_sessions s ON s.id=a.id WHERE s.id IS NULL OR (s.status='partial' AND s.details_expired=0) ORDER BY a.updated_at DESC,a.id DESC").all();const cutoff=await db.prepare('SELECT MIN(completed_at) AS oldest,COUNT(*) AS n FROM recent_match_index').first();return r.results.filter((r:any)=>cutoff.n<5||Date.parse(r.updated_at)>=Date.parse(cutoff.oldest)).map((r:any)=>({...r,score:JSON.parse(r.score_json),legacy:true,orderBasis:'旧库无完赛时间，按原更新时间估计；不视为精确完赛时刻'}));}
export async function importLegacyStep(db:any,id:string,cursor:number){
 if(!validId(id)||!Number.isInteger(cursor)||cursor<0||cursor>1162)throw new RecordError('旧记录游标无效');
 const existing=await db.prepare('SELECT status,details_expired FROM match_sessions WHERE id=?').bind(id).first();if(existing?.details_expired)return {done:true,expired:true,id};if(existing?.status==='complete')return {done:true,id};
 const r=await db.prepare("SELECT write_hash,header_json,event_count,revision,updated_at FROM match_archives WHERE id=? AND status='complete'").bind(id).first();if(!r)throw new RecordError('旧记录尚未完整保存',404);
 const raw=JSON.parse(r.header_json),eventsCount=r.event_count,preparations=raw.preparationRounds||[],{events,preparationRounds,...rest}=raw;
 const order=await db.prepare("SELECT id FROM match_archives WHERE status='complete' ORDER BY updated_at DESC,id DESC LIMIT 5").all(),rank=order.results.findIndex((x:any)=>x.id===id);
 const header={...rest,eventCount:eventsCount,preparationCount:preparations.length,legacyImport:{orderBasis:'legacy-updated-at-estimate',originalUpdatedAt:r.updated_at,originalFormat:raw.version,completionSequence:-(4000000000000000-Date.parse(r.updated_at)*1000)+Math.max(0,4-rank)},projectRecordId:id};
 const headerSaved=await db.prepare("SELECT 1 AS yes FROM match_record_units WHERE match_id=? AND kind='header'").bind(id).first();
 if(!headerSaved){await saveUnit(db,{id,kind:'header',ordinal:0,revision:r.revision,...await encodeRecord(header)},'',r.write_hash);}
 const total=eventsCount+preparations.length;if(cursor===0&&existing){const saved=await db.prepare('SELECT kind,ordinal FROM match_record_units WHERE match_id=?').bind(id).all(),keys=new Set(saved.results.map((u:any)=>u.kind+':'+u.ordinal));while(cursor<total&&keys.has(cursor<eventsCount?'event:'+(cursor+1):'preparation:'+(cursor-eventsCount+1)))cursor++;}
 const until=Math.min(cursor+3,total);
 for(let i=cursor;i<until;i++){
  if(i<eventsCount){const row=await db.prepare('SELECT event_json FROM match_events WHERE match_id=? AND event_id=?').bind(id,i+1).first();if(!row)throw new RecordError('旧比赛缺少行动分段',409);await saveUnit(db,{id,kind:'event',ordinal:i+1,revision:r.revision,...await encodeRecord(JSON.parse(row.event_json))},'',r.write_hash);}
  else await saveUnit(db,{id,kind:'preparation',ordinal:i-eventsCount+1,revision:r.revision,...await encodeRecord(preparations[i-eventsCount])},'',r.write_hash);
 }
 if(until===total){const result=await finalize(db,id,'',r.write_hash);return {id,done:result.complete,cursor:until,total,orderBasis:'legacy-import-order; historical completion time unknown'};}
 return {id,done:false,cursor:until,total};
}
