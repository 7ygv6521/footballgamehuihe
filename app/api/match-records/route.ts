import {env} from 'cloudflare:workers';
const json=(v:unknown,s=200)=>Response.json(v,{status:s,headers:{'Cache-Control':'no-store'}});
const idValid=(id:unknown)=>typeof id==='string'&&/^[a-zA-Z0-9-]{10,80}$/.test(id);
export async function GET(request:Request){
 try{const u=new URL(request.url),id=u.searchParams.get('id');
  if(id){if(!idValid(id))return json({error:'记录编号无效'},400);
   const row=await env.DB.prepare('SELECT header_json,event_count,expected_events,status,updated_at FROM match_archives WHERE id=?').bind(id).first();if(!row)return json({error:'尚未保存该局'},404);
   const events=await env.DB.prepare('SELECT event_json FROM match_events WHERE match_id=? ORDER BY event_id').bind(id).all();
   return json({...JSON.parse(String(row.header_json)),events:events.results.map((e:any)=>JSON.parse(e.event_json)),cloudArchive:{id,status:row.status,savedEvents:row.event_count,expectedEvents:row.expected_events,updatedAt:row.updated_at}});
  }
  const limit=Math.floor(Math.min(50,Math.max(1,Number(u.searchParams.get('limit'))||20))),completed=u.searchParams.get('status')!=='all';
  const rows=await env.DB.prepare('SELECT id,game_version AS gameVersion,created_at AS createdAt,updated_at AS updatedAt,status,event_count AS savedEvents,expected_events AS expectedEvents,score_json AS scoreJson FROM match_archives '+(completed?"WHERE status='complete' ":'')+'ORDER BY updated_at DESC LIMIT ?').bind(limit).all();
  return json({matches:rows.results.map((r:any)=>{const {scoreJson,...row}=r;return {...row,score:JSON.parse(scoreJson),recordUrl:'/api/match-records?id='+encodeURIComponent(r.id)};}),storage:'cloud D1; full event paths, decisions, random rolls and snapshots',completedOnly:completed});
 }catch{return json({error:'云端记录暂不可读取，请稍后重试'},503);}
}
export async function POST(request:Request){
 if(request.headers.get('origin')&&request.headers.get('origin')!==new URL(request.url).origin)return json({error:'来源无效'},403);
 if(!request.headers.get('content-type')?.includes('application/json'))return json({error:'格式无效'},415);
 try{
  const key=request.headers.get('x-match-write-key');if(!key||!/^[a-zA-Z0-9-]{20,100}$/.test(key))return json({error:'保存凭据无效'},400);
  const reader=request.body?.getReader();if(!reader)return json({error:'空记录'},400);let n=0;const parts:Uint8Array[]=[];for(;;){const v=await reader.read();if(v.done)break;n+=v.value.length;if(n>3150000){await reader.cancel();return json({error:'记录分段过大'},413);}parts.push(v.value);}const bytes=new Uint8Array(n);let at=0;for(const p of parts){bytes.set(p,at);at+=p.length;}
  const {id,revision,header,events}=JSON.parse(new TextDecoder().decode(bytes));
  if(idValid(id)){const expired=await env.DB.prepare('SELECT details_expired FROM match_sessions WHERE id=?').bind(id).first();if(expired?.details_expired)return json({error:'该局详细记录已按最近5场策略清理'},410);}
  if(!idValid(id)||!Number.isInteger(revision)||revision<1||!header||header.format!=='rosebud-football-analysis'||header.projectRecordId!==id||!Array.isArray(events)||events.length>10||!Number.isInteger(header.eventCount)||header.eventCount<0||header.eventCount>162||!header.match||!Array.isArray(header.match.score)||header.match.score.length!==2||!header.match.score.every((x:any)=>Number.isInteger(x)&&x>=0&&x<=100)||!Array.isArray(header.teams)||header.teams.length!==2)return json({error:'记录字段无效'},400);
  const headerJson=JSON.stringify(header);if(new TextEncoder().encode(headerJson).length>2600000)return json({error:'记录头过大'},413);
  for(const e of events)if(!e||!Number.isInteger(e.eventId)||e.eventId<1||e.eventId>header.eventCount||!Array.isArray(e.playerMovements)||!Array.isArray(e.positionsAfter)||new TextEncoder().encode(JSON.stringify(e)).length>350000)return json({error:'动作记录无效或过大'},400);
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key)),hash=Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,'0')).join('');
  const existing=await env.DB.prepare('SELECT write_hash FROM match_archives WHERE id=?').bind(id).first();if(existing&&existing.write_hash!==hash)return json({error:'该局保存凭据不匹配'},403);
  const now=new Date().toISOString();
  const statements=[env.DB.prepare("INSERT INTO match_archives (id,write_hash,game_version,created_at,updated_at,status,event_count,expected_events,revision,score_json,header_json) VALUES (?,?,?,?,?,'partial',0,?,?,?,?) ON CONFLICT(id) DO UPDATE SET updated_at=excluded.updated_at,expected_events=excluded.expected_events,revision=excluded.revision,score_json=excluded.score_json,header_json=excluded.header_json WHERE match_archives.write_hash=excluded.write_hash AND excluded.revision>=match_archives.revision").bind(id,hash,String(header.gameVersion||'unknown'),now,now,header.eventCount,revision,JSON.stringify(header.match.score),headerJson),...events.map((e:any)=>env.DB.prepare('INSERT INTO match_events (id,match_id,event_id,event_json) SELECT ?,?,?,? WHERE EXISTS (SELECT 1 FROM match_archives WHERE id=? AND write_hash=?) ON CONFLICT(id) DO NOTHING').bind(id+':'+e.eventId,id,e.eventId,JSON.stringify(e),id,hash))];
  await env.DB.batch(statements);
  await env.DB.prepare("UPDATE match_archives SET event_count=(SELECT COUNT(*) FROM match_events WHERE match_id=?),status=CASE WHEN json_extract(header_json,'$.runtimeFailure')=1 THEN 'failed' WHEN json_extract(header_json,'$.match.phase')='end' AND expected_events BETWEEN 1 AND 162 AND (SELECT COUNT(*) FROM match_events WHERE match_id=?)=expected_events THEN 'complete' ELSE 'partial' END WHERE id=? AND write_hash=?").bind(id,id,id,hash).run();
  const row=await env.DB.prepare('SELECT event_count,status,revision FROM match_archives WHERE id=?').bind(id).first();return json({saved:true,id,savedEvents:row?.event_count,status:row?.status,revision:row?.revision});
 }catch{return json({error:'保存未完成，游戏会自动重试'},503);}
}
