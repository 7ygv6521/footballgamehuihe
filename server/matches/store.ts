import {decodeRecord,encodeRecord,sha256,splitText,CHUNK_CHARACTERS} from '../../src/game/records/codec.js';
import {decisionFacts,decisionSummary} from '../../src/game/records/decision-facts.js';
type DB=any;
export class RecordError extends Error{status:number;constructor(message:string,status=400){super(message);this.status=status;}}
export const MAX_MATCH_EVENT_RECORDS=500;
export const validId=(id:unknown)=>typeof id==='string'&&/^[a-zA-Z0-9-]{10,80}$/.test(id);
const unitId=(id:string,kind:string,ordinal:number)=>`${id}:${kind}:${ordinal}`;
const parse=(s:any)=>JSON.parse(String(s));
const stmt=(db:DB,sql:string,...args:any[])=>db.prepare(sql).bind(...args);
function insertRows(db:DB,table:string,columns:string[],rows:any[][],suffix='',guard:any=null){
 const result=[],perStatement=Math.floor((100-(guard?.args.length||0))/columns.length);
 for(let i=0;i<rows.length;i+=perStatement){const batch=rows.slice(i,i+perStatement);const values=batch.map(()=>`(${columns.map(()=>'?').join(',')})`).join(','),select=guard?`SELECT ${columns.map((_,i)=>'column'+(i+1)).join(',')} FROM (VALUES ${values}) WHERE ${guard.sql}`:`VALUES ${values}`;result.push(stmt(db,`INSERT INTO ${table} (${columns.join(',')}) ${select}${suffix}`,...batch.flat(),...(guard?.args||[])));}
 return result;
}
const hashKey=(key:string)=>sha256(new TextEncoder().encode(key));
function validateHeader(h:any,id:string){if(h?.format!=='rosebud-football-analysis'||h.projectRecordId!==id||!Array.isArray(h.teams)||h.teams.length!==2||!Array.isArray(h.match?.score)||h.match.score.length!==2||!h.match.score.every((n:any)=>Number.isInteger(n)&&n>=0&&n<=100)||!Number.isInteger(h.eventCount)||h.eventCount<0||h.eventCount>MAX_MATCH_EVENT_RECORDS||!Number.isInteger(h.preparationCount)||h.preparationCount<0||h.preparationCount>1000)throw new RecordError('比赛摘要无效');if(h.completedAt&&!Number.isFinite(Date.parse(h.completedAt)))throw new RecordError('完赛时间无效');}
function tinyStats(h:any){const t=h.statistics?.totals||{};return JSON.stringify({_completionTimeBasis:h.legacyImport?'legacy-estimate':h.completedAt?'device-recorded':'server-first-end',...Object.fromEntries(['shots','shotsOnTarget','goals','passAttempts','passesCompleted','tackleDuels','tacklesWon','fouls','outs','cornersAwarded','offsides','yellowCards','redCards'].map(k=>[k,t[k]??0]))});}
async function session(db:DB,id:string,hash:string){const row=await stmt(db,'SELECT * FROM match_sessions WHERE id=?',id).first();if(!row)throw new RecordError('先保存比赛摘要',409);if(row.write_hash!==hash)throw new RecordError('保存凭据不匹配',403);if(row.details_expired)throw new RecordError('该局详情已按最近5场策略清理',410);return row;}

export async function saveUnit(db:DB,p:any,key:string,importHash?:string){
 const {id,kind,ordinal,revision}=p;if(!validId(id)||!['header','event','preparation'].includes(kind)||!Number.isInteger(ordinal)||ordinal<0||ordinal>1000||(kind==='header'&&ordinal!==0)||(kind!=='header'&&ordinal<1)||!Number.isInteger(revision)||revision<1)throw new RecordError('分段标识无效');
 if(!importHash&&(!key||!/^[a-zA-Z0-9-]{20,100}$/.test(key)))throw new RecordError('保存凭据无效');
 const hash=importHash||await hashKey(key),value=await decodeRecord(p,kind==='header'?3000000:1200000),now=new Date().toISOString();
 let row=await stmt(db,'SELECT * FROM match_sessions WHERE id=?',id).first();
 if(row?.write_hash!==undefined&&row.write_hash!==hash)throw new RecordError('保存凭据不匹配',403);
 if(row?.details_expired)throw new RecordError('该局详情已到期',410);
 if(kind==='header'){
  if(value.legacyImport&&!importHash)throw new RecordError('历史来源字段不可由客户端设置');
  const existingUnit=await stmt(db,'SELECT revision,digest FROM match_record_units WHERE id=?',unitId(id,kind,ordinal)).first();if(existingUnit?.revision===revision&&existingUnit.digest!==p.digest)throw new RecordError('同一摘要版本的内容不一致',409);
  validateHeader(value,id);const source=row?.source||(p.source==='simulation'?'simulation':'real');
  if(row?.status==='complete'&&revision>row.revision)throw new RecordError('已完赛摘要不可修改',409);
  await stmt(db,"INSERT INTO match_sessions (id,write_hash,source,game_version,created_at,updated_at,status,revision,expected_events,expected_preparations,saved_events,saved_preparations,phase,score_json,stats_json,details_expired) VALUES (?,?,?,?,?,?,'partial',?,?,?,0,0,?,?,?,0) ON CONFLICT(id) DO UPDATE SET updated_at=excluded.updated_at,revision=excluded.revision,expected_events=excluded.expected_events,expected_preparations=excluded.expected_preparations,phase=excluded.phase,score_json=excluded.score_json,stats_json=excluded.stats_json WHERE match_sessions.write_hash=excluded.write_hash AND excluded.revision>=match_sessions.revision AND match_sessions.details_expired=0 AND match_sessions.status!='complete'",id,hash,source,String(value.gameVersion||'unknown'),value.startedAt||now,now,revision,value.eventCount,value.preparationCount,value.runtimeFailure?'failed':value.match.phase,JSON.stringify(value.match.score),tinyStats(value)).run();
  if(value.match.phase==='end'){const recorded=value.legacyImport?.originalUpdatedAt||value.completedAt||now;if(!Number.isFinite(Date.parse(recorded)))throw new RecordError('完赛时间无效');await stmt(db,'UPDATE match_sessions SET completed_at=COALESCE(completed_at,?) WHERE id=? AND revision=?',new Date(recorded).toISOString(),id,revision).run();}
  if(value.runtimeFailure)await stmt(db,"UPDATE match_sessions SET status='failed' WHERE id=? AND revision=? AND details_expired=0",id,revision).run();
 }else{
  row=await session(db,id,hash);
  if(kind==='event'&&(!Number.isInteger(value.eventId)||value.eventId!==ordinal||ordinal>row.expected_events||!Array.isArray(value.positionsAfter)||!Array.isArray(value.playerMovements)))throw new RecordError('动作结构无效');
  if(kind==='preparation'&&ordinal>row.expected_preparations)throw new RecordError('准备回合序号无效');
 }
 const uid=unitId(id,kind,ordinal),old=await stmt(db,'SELECT revision,digest FROM match_record_units WHERE id=?',uid).first();
 if(old&&(kind!=='header'||old.revision>=revision)){if(kind!=='header'&&old.digest!==p.digest)throw new RecordError('已保存行动内容不可改变',409);return {saved:true,id,kind,ordinal,duplicate:true};}
 if(kind==='header'&&revision<(await session(db,id,hash)).revision)return {saved:true,id,kind,ordinal,stale:true};
 const guard={sql:`EXISTS (SELECT 1 FROM match_sessions WHERE id=? AND write_hash=? AND details_expired=0${kind==='header'?" AND revision=? AND status!='complete'":''})${kind==='header'?'':' AND NOT EXISTS (SELECT 1 FROM match_record_units WHERE id=? AND digest!=?)'}`,args:kind==='header'?[id,hash,revision]:[id,hash,uid,p.digest]};
 const parts=splitText(p.data,CHUNK_CHARACTERS);if(parts.length>360)throw new RecordError('分段数量超限',413);
 const statements=[stmt(db,'DELETE FROM match_record_chunks WHERE unit_id=? AND '+guard.sql,uid,...guard.args),...insertRows(db,'match_record_chunks',['id','unit_id','match_id','part','data'],parts.map((data:string,i:number)=>[`${uid}:${i}`,uid,id,i,data]),'',guard),stmt(db,'INSERT INTO match_record_units (id,match_id,kind,ordinal,revision,digest,chunks,raw_bytes,encoding) SELECT ?,?,?,?,?,?,?,?,? WHERE '+guard.sql+' ON CONFLICT(id) DO UPDATE SET revision=excluded.revision,digest=excluded.digest,chunks=excluded.chunks,raw_bytes=excluded.raw_bytes,encoding=excluded.encoding',uid,id,kind,ordinal,revision,p.digest,parts.length,p.rawBytes||0,p.encoding,...guard.args)];
 if(kind==='event'){
  const facts=splitText(JSON.stringify(decisionSummary(value)),1536);
  statements.push(stmt(db,'DELETE FROM match_decision_facts WHERE match_id=? AND event_id=? AND '+guard.sql,id,ordinal,...guard.args),...insertRows(db,'match_decision_facts',['id','match_id','event_id','round','slot','actor','action','part','parts','facts_json'],facts.map((text:string,i:number)=>[`${id}:${ordinal}:${i}`,id,ordinal,value.round||0,value.actionSlot||0,String(value.actor).slice(0,100),value.action,i,facts.length,text]),'',guard));
  const problems=Object.entries(value.checks||{}).filter(([k,v])=>v===false&&k!=='samplesTruncated').map(([k])=>k),reception=value.passReception;
  if(value.action==='pass'&&reception?.sameTeam&&reception.phase==='flight'&&reception.intendedReceiver&&reception.actualReceiver!==reception.intendedReceiver)problems.push('U10:非目标队友绕过本方飞行接应资格');
  if(problems.length)statements.push(...insertRows(db,'match_anomaly_evidence',['id','match_id','event_id','reason','digest','part','parts','data'],parts.map((data:string,i:number)=>[`${id}:${ordinal}:${i}`,id,ordinal,problems.join(';').slice(0,500),p.digest,i,parts.length,data]),' ON CONFLICT(id) DO NOTHING',guard));
 }
 await db.batch(statements);
 const stored=await stmt(db,'SELECT digest,revision FROM match_record_units WHERE id=?',uid).first();if(!stored){const current=await stmt(db,'SELECT details_expired FROM match_sessions WHERE id=?',id).first();throw new RecordError(current?.details_expired?'详情已到期':'分段尚未确认',current?.details_expired?410:503);}if(kind!=='header'&&stored.digest!==p.digest)throw new RecordError('该行动已保存其他内容',409);if(kind==='header'&&stored.revision>revision)return {saved:true,id,kind,ordinal,stale:true};
 await stmt(db,"UPDATE match_sessions SET saved_events=(SELECT COUNT(*) FROM match_record_units WHERE match_id=? AND kind='event'),saved_preparations=(SELECT COUNT(*) FROM match_record_units WHERE match_id=? AND kind='preparation'),updated_at=? WHERE id=? AND details_expired=0",id,id,now,id).run();
 return {saved:true,id,kind,ordinal,digest:p.digest,parts:parts.length};
}

export async function readUnit(db:DB,id:string,kind:string,ordinal:number){
 const row=await stmt(db,'SELECT encoding,digest,chunks FROM match_record_units WHERE id=?',unitId(id,kind,ordinal)).first();if(!row)throw new RecordError('该行动尚未保存或详情已到期',404);
 const result=await stmt(db,'SELECT part,data FROM match_record_chunks WHERE unit_id=? ORDER BY part',unitId(id,kind,ordinal)).all(),parts=result.results;
 if(parts.length!==row.chunks||parts.some((p:any,i:number)=>p.part!==i))throw new RecordError('云端分段不完整',503);
 return decodeRecord({...row,data:parts.map((p:any)=>p.data).join('')},kind==='header'?3000000:1200000);
}

export async function finalize(db:DB,id:string,key:string,importHash?:string){
 const hash=importHash||await hashKey(key),s=await session(db,id,hash);
 const count=await stmt(db,"SELECT COUNT(*) AS n,MIN(ordinal) AS lo,MAX(ordinal) AS hi FROM match_record_units WHERE match_id=? AND kind='event'",id).first(),prep=await stmt(db,"SELECT COUNT(*) AS n,MIN(ordinal) AS lo,MAX(ordinal) AS hi FROM match_record_units WHERE match_id=? AND kind='preparation'",id).first();
 const complete=s.phase==='end'&&s.expected_events>0&&count.n===s.expected_events&&count.lo===1&&count.hi===s.expected_events&&prep.n===s.expected_preparations&&(!prep.n||prep.lo===1&&prep.hi===s.expected_preparations);
 if(!complete)return {saved:true,complete:false,savedEvents:count.n,expectedEvents:s.expected_events,savedPreparations:prep.n,expectedPreparations:s.expected_preparations};
 // Every unit was decoded and hash-verified at ingestion; require a valid final header too.
 const header=await readUnit(db,id,'header',0);if(header.match.phase!=='end'||header.eventCount!==s.expected_events||header.preparationCount!==s.expected_preparations)throw new RecordError('完赛摘要与分段不一致',409);
 const now=s.completed_at||header.legacyImport?.originalUpdatedAt||new Date().toISOString(),sequence=header.legacyImport?.completionSequence??null;
 await db.batch([
  stmt(db,"UPDATE match_sessions SET status='complete',completed_at=COALESCE(completed_at,?),saved_events=?,saved_preparations=? WHERE id=? AND details_expired=0 AND revision=? AND expected_events=? AND expected_preparations=? AND phase='end' AND EXISTS (SELECT 1 FROM match_record_units WHERE match_id=? AND kind='header' AND revision=?)",now,count.n,prep.n,id,s.revision,s.expected_events,s.expected_preparations,id,s.revision),
  stmt(db,"INSERT INTO match_completions (sequence,match_id,completed_at) SELECT ?,id,completed_at FROM match_sessions WHERE id=? AND details_expired=0 AND status='complete' ON CONFLICT(match_id) DO NOTHING",sequence,id),
  stmt(db,"INSERT INTO recent_match_index (id,sequence,game_version,completed_at,score_json,event_count,preparation_count,stats_json,verified) SELECT s.id,c.sequence,s.game_version,c.completed_at,s.score_json,s.saved_events,s.saved_preparations,s.stats_json,1 FROM match_sessions s JOIN match_completions c ON c.match_id=s.id WHERE s.id=? AND s.source='real' AND s.details_expired=0 AND s.status='complete' ON CONFLICT(id) DO NOTHING",id),
  stmt(db,"UPDATE match_sessions SET details_expired=1 WHERE id IN (SELECT id FROM recent_match_index ORDER BY completed_at DESC,sequence DESC LIMIT -1 OFFSET 5)"),
  stmt(db,"INSERT INTO match_sessions (id,write_hash,source,game_version,created_at,updated_at,completed_at,status,revision,expected_events,expected_preparations,saved_events,saved_preparations,phase,score_json,stats_json,details_expired) SELECT a.id,a.write_hash,'real',a.game_version,a.created_at,a.updated_at,a.updated_at,'complete',a.revision,a.expected_events,0,a.event_count,0,'end',a.score_json,'{}',1 FROM match_archives a WHERE a.status='complete' AND NOT EXISTS (SELECT 1 FROM match_sessions s WHERE s.id=a.id) AND a.updated_at<(SELECT MIN(i.completed_at) FROM recent_match_index i JOIN match_sessions s ON s.id=i.id WHERE s.details_expired=0 HAVING COUNT(*)>=5) ON CONFLICT(id) DO NOTHING"),
  stmt(db,'DELETE FROM match_record_chunks WHERE match_id IN (SELECT id FROM match_sessions WHERE details_expired=1)'),
  stmt(db,'DELETE FROM match_record_units WHERE match_id IN (SELECT id FROM match_sessions WHERE details_expired=1)'),
  stmt(db,'DELETE FROM match_decision_facts WHERE match_id IN (SELECT id FROM match_sessions WHERE details_expired=1)'),
  stmt(db,'DELETE FROM match_events WHERE match_id IN (SELECT id FROM match_sessions WHERE details_expired=1)'),
  stmt(db,"UPDATE match_archives SET header_json='{\"detailsExpired\":true}',status='expired',event_count=0 WHERE id IN (SELECT id FROM match_sessions WHERE details_expired=1) AND status!='expired'"),
  stmt(db,'DELETE FROM recent_match_index WHERE id IN (SELECT id FROM match_sessions WHERE details_expired=1)')
 ]);
 const settled=await stmt(db,'SELECT status FROM match_sessions WHERE id=?',id).first();if(settled?.status!=='complete')return {saved:true,complete:false,id,retry:true};
 return {saved:true,complete:true,id,savedEvents:count.n,savedPreparations:prep.n,retention:5};
}

export async function listMatches(db:DB){const rows=await db.prepare("SELECT s.id,s.game_version,s.source,s.status,s.created_at,s.completed_at,s.saved_events,s.expected_events,s.saved_preparations,s.expected_preparations,s.score_json,s.stats_json,c.sequence FROM match_sessions s LEFT JOIN match_completions c ON c.match_id=s.id WHERE s.source='real' AND s.details_expired=0 ORDER BY CASE WHEN s.status='complete' THEN 0 ELSE 1 END,s.completed_at DESC,c.sequence DESC,s.created_at DESC LIMIT 10").all();return rows.results.map((r:any)=>{const {score_json,stats_json,...rest}=r;return {...rest,score:parse(score_json),statistics:parse(stats_json),completionTimeBasis:parse(stats_json)._completionTimeBasis};});}
export async function listEvents(db:DB,id:string,after=0){const rows=await stmt(db,'SELECT event_id,round,slot,actor,action,part,parts,facts_json FROM match_decision_facts WHERE match_id=? AND event_id>? ORDER BY event_id,part LIMIT 240',id,after).all();const groups=new Map<number,any[]>();for(const row of rows.results){if(!groups.has(row.event_id))groups.set(row.event_id,[]);groups.get(row.event_id)!.push(row);}const events=[];for(const parts of groups.values()){if(parts.length!==parts[0].parts)break;events.push(parse(parts.map(x=>x.facts_json).join('')));}const last=events.at(-1)?.eventId??after,more=await stmt(db,'SELECT 1 AS yes FROM match_decision_facts WHERE match_id=? AND event_id>? LIMIT 1',id,last).first();return {events,nextAfter:events.at(-1)?.eventId??null,hasMore:!!more};}
export async function eventDetail(db:DB,id:string,event:number){return decisionFacts(await readUnit(db,id,'event',event));}
