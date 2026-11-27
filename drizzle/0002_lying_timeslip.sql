CREATE TABLE `match_completions` (
	`sequence` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`match_id` text NOT NULL,
	`completed_at` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `completion_match` ON `match_completions` (`match_id`);--> statement-breakpoint
CREATE TABLE `match_decision_facts` (
	`id` text PRIMARY KEY NOT NULL,
	`match_id` text NOT NULL,
	`event_id` integer NOT NULL,
	`round` integer NOT NULL,
	`slot` integer NOT NULL,
	`actor` text NOT NULL,
	`action` text NOT NULL,
	`part` integer NOT NULL,
	`parts` integer NOT NULL,
	`facts_json` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `fact_match_event` ON `match_decision_facts` (`match_id`,`event_id`,`part`);--> statement-breakpoint
CREATE TABLE `match_record_chunks` (
	`id` text PRIMARY KEY NOT NULL,
	`unit_id` text NOT NULL,
	`match_id` text NOT NULL,
	`part` integer NOT NULL,
	`data` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `chunk_unit_order` ON `match_record_chunks` (`unit_id`,`part`);--> statement-breakpoint
CREATE INDEX `chunk_match` ON `match_record_chunks` (`match_id`);--> statement-breakpoint
CREATE TABLE `match_record_units` (
	`id` text PRIMARY KEY NOT NULL,
	`match_id` text NOT NULL,
	`kind` text NOT NULL,
	`ordinal` integer NOT NULL,
	`revision` integer NOT NULL,
	`digest` text NOT NULL,
	`chunks` integer NOT NULL,
	`raw_bytes` integer NOT NULL,
	`encoding` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `unit_match_kind` ON `match_record_units` (`match_id`,`kind`,`ordinal`);--> statement-breakpoint
CREATE TABLE `match_sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`write_hash` text NOT NULL,
	`source` text NOT NULL,
	`game_version` text NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	`completed_at` text,
	`status` text NOT NULL,
	`revision` integer NOT NULL,
	`expected_events` integer NOT NULL,
	`expected_preparations` integer NOT NULL,
	`saved_events` integer NOT NULL,
	`saved_preparations` integer NOT NULL,
	`phase` text NOT NULL,
	`score_json` text NOT NULL,
	`stats_json` text NOT NULL,
	`details_expired` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE INDEX `session_source_status` ON `match_sessions` (`source`,`status`);--> statement-breakpoint
CREATE TABLE `recent_match_index` (
	`id` text PRIMARY KEY NOT NULL,
	`sequence` integer NOT NULL,
	`game_version` text NOT NULL,
	`completed_at` text NOT NULL,
	`score_json` text NOT NULL,
	`event_count` integer NOT NULL,
	`preparation_count` integer NOT NULL,
	`stats_json` text NOT NULL,
	`verified` integer NOT NULL
);
