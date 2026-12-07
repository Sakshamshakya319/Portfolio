CREATE TABLE `site_settings` (
	`key` text PRIMARY KEY NOT NULL,
	`site_name` text NOT NULL,
	`brand_tagline` text NOT NULL,
	`active_experience` text NOT NULL,
	`updated_at` integer NOT NULL
);
