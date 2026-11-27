CREATE TABLE `animation_triggers` (
	`trigger_id` text PRIMARY KEY NOT NULL,
	`animation_key` text NOT NULL,
	`match_id` text NOT NULL,
	`game_version` text NOT NULL,
	`event_id` integer NOT NULL,
	`player` text NOT NULL,
	`round` integer NOT NULL,
	`slot` integer NOT NULL,
	`phase_seconds` real NOT NULL,
	`direction` text NOT NULL,
	`triggered_at` text NOT NULL,
	`received_at` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `animation_key_time` ON `animation_triggers` (`animation_key`,`triggered_at`);--> statement-breakpoint
CREATE INDEX `animation_time` ON `animation_triggers` (`triggered_at`);