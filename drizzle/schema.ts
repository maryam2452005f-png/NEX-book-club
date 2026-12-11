import { index, int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/** Manus OAuth identities used by the site. */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"), email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const applications = mysqlTable("club_applications", {
  id: int("id").autoincrement().primaryKey(),
  fullName: varchar("fullName", { length: 160 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  age: int("age").notNull(),
  educationalStage: varchar("educationalStage", { length: 120 }).notNull(),
  readingHabits: text("readingHabits").notNull(), interests: text("interests").notNull(),
  recentBook: varchar("recentBook", { length: 240 }), favoriteAuthor: varchar("favoriteAuthor", { length: 240 }),
  participationReadiness: varchar("participationReadiness", { length: 80 }).notNull(),
  readingLanguage: varchar("readingLanguage", { length: 80 }).notNull(), expectedBenefits: text("expectedBenefits").notNull(),
  volunteerInterest: int("volunteerInterest").notNull().default(0), availability: text("availability").notNull(),
  referralSource: varchar("referralSource", { length: 160 }).notNull(), agreedToRules: int("agreedToRules").notNull().default(0),
  status: mysqlEnum("status", ["pending", "accepted", "rejected", "incomplete"]).notNull().default("pending"),
  membershipEndedAt: timestamp("membershipEndedAt"), retentionDeleteAt: timestamp("retentionDeleteAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, table => [index("club_applications_email_status_idx").on(table.email, table.status), index("club_applications_retention_idx").on(table.retentionDeleteAt)]);

export const siteContent = mysqlTable("site_content", {
  contentKey: varchar("contentKey", { length: 120 }).primaryKey(), value: text("value").notNull(),
  updatedBy: int("updatedBy"), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const forumPosts = mysqlTable("forum_posts", {
  id: int("id").autoincrement().primaryKey(), authorId: int("authorId").notNull(),
  title: varchar("title", { length: 180 }).notNull(), body: text("body").notNull(),
  status: mysqlEnum("status", ["pending", "published", "hidden"]).notNull().default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, table => [index("forum_posts_status_created_idx").on(table.status, table.createdAt), index("forum_posts_author_idx").on(table.authorId)]);

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Application = typeof applications.$inferSelect;
export type NewApplication = typeof applications.$inferInsert;
export type ForumPost = typeof forumPosts.$inferSelect;
