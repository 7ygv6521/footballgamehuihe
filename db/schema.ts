import {sqliteTable,text,integer,real,index,uniqueIndex} from 'drizzle-orm/sqlite-core';
export const animationTriggers=sqliteTable('animation_triggers',{
 triggerId:text('trigger_id').primaryKey(),animationKey:text('animation_key').notNull(),matchId:text('match_id').notNull(),gameVersion:text('game_version').notNull(),eventId:integer('event_id').notNull(),player:text('player').notNull(),round:integer('round').notNull(),slot:integer('slot').notNull(),phaseSeconds:real('phase_seconds').notNull(),direction:text('direction').notNull(),triggeredAt:text('triggered_at').notNull(),receivedAt:text('received_at').notNull()
},t=>[index('animation_key_time').on(t.animationKey,t.triggeredAt),index('animation_time').on(t.triggeredAt)]);
export const matchArchives=sqliteTable('match_archives',{
 id:text('id').primaryKey(),writeHash:text('write_hash').notNull(),gameVersion:text('game_version').notNull(),
 createdAt:text('created_at').notNull(),updatedAt:text('updated_at').notNull(),status:text('status').notNull(),
 eventCount:integer('event_count').notNull(),expectedEvents:integer('expected_events').notNull(),
 revision:integer('revision').notNull(),scoreJson:text('score_json').notNull(),headerJson:text('header_json').notNull()
},t=>[index('match_archive_recent').on(t.status,t.updatedAt)]);
export const matchEvents=sqliteTable('match_events',{
 id:text('id').primaryKey(),matchId:text('match_id').notNull(),eventId:integer('event_id').notNull(),eventJson:text('event_json').notNull()
},t=>[index('match_events_order').on(t.matchId,t.eventId)]);
export const matchSessions=sqliteTable('match_sessions',{
 id:text('id').primaryKey(),writeHash:text('write_hash').notNull(),source:text('source').notNull(),gameVersion:text('game_version').notNull(),createdAt:text('created_at').notNull(),updatedAt:text('updated_at').notNull(),completedAt:text('completed_at'),status:text('status').notNull(),revision:integer('revision').notNull(),expectedEvents:integer('expected_events').notNull(),expectedPreparations:integer('expected_preparations').notNull(),savedEvents:integer('saved_events').notNull(),savedPreparations:integer('saved_preparations').notNull(),phase:text('phase').notNull(),scoreJson:text('score_json').notNull(),statsJson:text('stats_json').notNull(),detailsExpired:integer('details_expired').notNull().default(0)
},t=>[index('session_source_status').on(t.source,t.status)]);
export const matchCompletions=sqliteTable('match_completions',{
 sequence:integer('sequence').primaryKey({autoIncrement:true}),matchId:text('match_id').notNull(),completedAt:text('completed_at').notNull()
},t=>[uniqueIndex('completion_match').on(t.matchId)]);
export const recentMatchIndex=sqliteTable('recent_match_index',{
 id:text('id').primaryKey(),sequence:integer('sequence').notNull(),gameVersion:text('game_version').notNull(),completedAt:text('completed_at').notNull(),scoreJson:text('score_json').notNull(),eventCount:integer('event_count').notNull(),preparationCount:integer('preparation_count').notNull(),statsJson:text('stats_json').notNull(),verified:integer('verified').notNull()
});
export const matchRecordUnits=sqliteTable('match_record_units',{
 id:text('id').primaryKey(),matchId:text('match_id').notNull(),kind:text('kind').notNull(),ordinal:integer('ordinal').notNull(),revision:integer('revision').notNull(),digest:text('digest').notNull(),chunks:integer('chunks').notNull(),rawBytes:integer('raw_bytes').notNull(),encoding:text('encoding').notNull()
},t=>[index('unit_match_kind').on(t.matchId,t.kind,t.ordinal)]);
export const matchRecordChunks=sqliteTable('match_record_chunks',{
 id:text('id').primaryKey(),unitId:text('unit_id').notNull(),matchId:text('match_id').notNull(),part:integer('part').notNull(),data:text('data').notNull()
},t=>[index('chunk_unit_order').on(t.unitId,t.part),index('chunk_match').on(t.matchId)]);
export const matchDecisionFacts=sqliteTable('match_decision_facts',{
 id:text('id').primaryKey(),matchId:text('match_id').notNull(),eventId:integer('event_id').notNull(),round:integer('round').notNull(),slot:integer('slot').notNull(),actor:text('actor').notNull(),action:text('action').notNull(),part:integer('part').notNull(),parts:integer('parts').notNull(),factsJson:text('facts_json').notNull()
},t=>[index('fact_match_event').on(t.matchId,t.eventId,t.part)]);
export const matchAnomalyEvidence=sqliteTable('match_anomaly_evidence',{
 id:text('id').primaryKey(),matchId:text('match_id').notNull(),eventId:integer('event_id').notNull(),reason:text('reason').notNull(),digest:text('digest').notNull(),part:integer('part').notNull(),parts:integer('parts').notNull(),data:text('data').notNull()
},t=>[index('anomaly_match_event').on(t.matchId,t.eventId,t.part)]);
