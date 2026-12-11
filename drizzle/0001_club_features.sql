CREATE TABLE `club_applications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fullName` varchar(160) NOT NULL,
	`phone` varchar(40) NOT NULL,
	`email` varchar(320) NOT NULL,
	`age` int NOT NULL,
	`educationalStage` varchar(120) NOT NULL,
	`readingHabits` text NOT NULL,
	`interests` text NOT NULL,
	`recentBook` varchar(240),
	`favoriteAuthor` varchar(240),
	`participationReadiness` varchar(80) NOT NULL,
	`readingLanguage` varchar(80) NOT NULL,
	`expectedBenefits` text NOT NULL,
	`volunteerInterest` int NOT NULL DEFAULT 0,
	`availability` text NOT NULL,
	`referralSource` varchar(160) NOT NULL,
	`agreedToRules` int NOT NULL DEFAULT 0,
	`status` enum('pending','accepted','rejected','incomplete') NOT NULL DEFAULT 'pending',
	`membershipEndedAt` timestamp,
	`retentionDeleteAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `club_applications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `forum_posts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`authorId` int NOT NULL,
	`title` varchar(180) NOT NULL,
	`body` text NOT NULL,
	`status` enum('pending','published','hidden') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `forum_posts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `site_content` (
	`contentKey` varchar(120) NOT NULL,
	`value` text NOT NULL,
	`updatedBy` int,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `site_content_contentKey` PRIMARY KEY(`contentKey`)
);
