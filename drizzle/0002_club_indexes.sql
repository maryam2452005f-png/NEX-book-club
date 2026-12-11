CREATE INDEX `club_applications_email_status_idx` ON `club_applications` (`email`,`status`);--> statement-breakpoint
CREATE INDEX `club_applications_retention_idx` ON `club_applications` (`retentionDeleteAt`);--> statement-breakpoint
CREATE INDEX `forum_posts_status_created_idx` ON `forum_posts` (`status`,`createdAt`);--> statement-breakpoint
CREATE INDEX `forum_posts_author_idx` ON `forum_posts` (`authorId`);