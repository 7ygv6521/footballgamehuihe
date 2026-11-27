CREATE TABLE `match_anomaly_evidence` (
	`id` text PRIMARY KEY NOT NULL,
	`match_id` text NOT NULL,
	`event_id` integer NOT NULL,
	`reason` text NOT NULL,
	`digest` text NOT NULL,
	`part` integer NOT NULL,
	`parts` integer NOT NULL,
	`data` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `anomaly_match_event` ON `match_anomaly_evidence` (`match_id`,`event_id`,`part`);