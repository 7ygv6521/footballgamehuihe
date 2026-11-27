CREATE TABLE `match_archives` (
	`id` text PRIMARY KEY NOT NULL,
	`write_hash` text NOT NULL,
	`game_version` text NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	`status` text NOT NULL,
	`event_count` integer NOT NULL,
	`expected_events` integer NOT NULL,
	`revision` integer NOT NULL,
	`score_json` text NOT NULL,
	`header_json` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `match_archive_recent` ON `match_archives` (`status`,`updated_at`);--> statement-breakpoint
CREATE TABLE `match_events` (
	`id` text PRIMARY KEY NOT NULL,
	`match_id` text NOT NULL,
	`event_id` integer NOT NULL,
	`event_json` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `match_events_order` ON `match_events` (`match_id`,`event_id`);