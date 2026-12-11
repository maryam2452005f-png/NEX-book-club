import { COOKIE_NAME } from "@shared/const";
import { and, desc, eq, isNotNull, lte, sql } from "drizzle-orm";
import { z } from "zod";
import { applications, forumPosts, siteContent } from "../drizzle/schema";
import { getDb } from "./db";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { isSiteAdmin } from "./_core/adminAuth";
import { TRPCError } from "@trpc/server";

export const applicationInput = z.object({
  fullName: z.string().trim().min(2).max(160), phone: z.string().trim().min(6).max(40),
  email: z.string().trim().email().max(320).refine(v => v.toLowerCase().endsWith("@gmail.com"), "Please enter a Gmail address."), age: z.number().int().min(18).max(120),
  educationalStage: z.string().trim().min(2).max(120), readingHabits: z.string().trim().min(2).max(5000),
  interests: z.string().trim().min(2).max(5000), recentBook: z.string().trim().max(240).optional().default(""),
  favoriteAuthor: z.string().trim().max(240).optional().default(""), participationReadiness: z.string().trim().min(2).max(80),
  readingLanguage: z.string().trim().min(2).max(80), expectedBenefits: z.string().trim().min(2).max(5000),
  volunteerInterest: z.boolean(), availability: z.string().trim().min(2).max(3000),
  referralSource: z.string().trim().min(2).max(160), agreedToRules: z.boolean().refine(v => v), website: z.string().max(200).optional().default(""),
});
const retentionDate = (days: number) => new Date(Date.now() + days * 86400000);
async function purgeExpiredApplications() {
  const db = await getDb();
  if (db) await db.delete(applications).where(and(isNotNull(applications.retentionDeleteAt), lte(applications.retentionDeleteAt, new Date())));
}
async function requireActiveMember(email: string | null | undefined) {
  if (!email) throw new TRPCError({ code: "FORBIDDEN", message: "Sign in using the email on an accepted membership application." });
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Database is temporarily unavailable." });
  const [row] = await db.select({ id: applications.id }).from(applications).where(and(eq(applications.email, email.trim().toLowerCase()), eq(applications.status, "accepted"), sql`${applications.membershipEndedAt} IS NULL`)).limit(1);
  if (!row) throw new TRPCError({ code: "FORBIDDEN", message: "Forum access is for active, accepted members only." });
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(({ ctx }) => ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
    siteAdmin: publicProcedure.query(({ ctx }) => isSiteAdmin(ctx.user?.email)),
  }),
  registration: router({
    submit: publicProcedure.input(applicationInput).mutation(async ({ input }) => {
      if (input.website) throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid submission." });
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Registration service is temporarily unavailable." });
      await purgeExpiredApplications();
      const email = input.email.trim().toLowerCase();
      const [existing] = await db.select({ id: applications.id }).from(applications).where(and(eq(applications.email, email), eq(applications.status, "pending"))).limit(1);
      if (existing) throw new TRPCError({ code: "CONFLICT", message: "An application for this email is already being reviewed." });
      const { website: _website, volunteerInterest, agreedToRules, ...clean } = input;
      await db.insert(applications).values({ ...clean, email, volunteerInterest: volunteerInterest ? 1 : 0, agreedToRules: agreedToRules ? 1 : 0, status: "pending" });
      return { success: true } as const;
    }),
  }),
  content: router({
    publicValues: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) return {};
      const rows = await db.select().from(siteContent);
      return Object.fromEntries(rows.map(row => [row.contentKey, row.value]));
    }),
    save: adminProcedure.input(z.object({ key: z.string().trim().min(1).max(120), value: z.string().max(20000) })).mutation(async ({ ctx, input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE" });
      try { JSON.parse(input.value); } catch { throw new TRPCError({ code: "BAD_REQUEST", message: "Value must be valid JSON." }); }
      await db.insert(siteContent).values({ contentKey: input.key, value: input.value, updatedBy: ctx.user.id }).onDuplicateKeyUpdate({ set: { value: input.value, updatedBy: ctx.user.id } });
      return { success: true } as const;
    }),
  }),
  admin: router({
    applications: adminProcedure.query(async () => {
      await purgeExpiredApplications();
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE" });
      return db.select().from(applications).orderBy(desc(applications.createdAt)).limit(500);
    }),
    setApplicationStatus: adminProcedure.input(z.object({ id: z.number().int().positive(), status: z.enum(["accepted", "rejected", "incomplete"]) })).mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE" });
      await db.update(applications).set({ status: input.status, membershipEndedAt: null, retentionDeleteAt: input.status === "accepted" ? null : retentionDate(90) }).where(eq(applications.id, input.id));
      return { success: true } as const;
    }),
    endMembership: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE" });
      const ended = new Date();
      await db.update(applications).set({ membershipEndedAt: ended, retentionDeleteAt: new Date(ended.getTime() + 90 * 86400000) }).where(and(eq(applications.id, input.id), eq(applications.status, "accepted")));
      return { success: true } as const;
    }),
    deleteApplication: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE" });
      await db.delete(applications).where(eq(applications.id, input.id));
      return { success: true } as const;
    }),
    forumPosts: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE" });
      return db.select().from(forumPosts).orderBy(desc(forumPosts.createdAt)).limit(500);
    }),
    moderateForumPost: adminProcedure.input(z.object({ id: z.number().int().positive(), status: z.enum(["published", "hidden", "pending"]) })).mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE" });
      await db.update(forumPosts).set({ status: input.status }).where(eq(forumPosts.id, input.id));
      return { success: true } as const;
    }),
    deleteForumPost: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE" });
      await db.delete(forumPosts).where(eq(forumPosts.id, input.id));
      return { success: true } as const;
    }),
  }),
  forum: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      await requireActiveMember(ctx.user.email);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE" });
      return db.select().from(forumPosts).where(eq(forumPosts.status, "published")).orderBy(desc(forumPosts.createdAt)).limit(100);
    }),
    create: protectedProcedure.input(z.object({ title: z.string().trim().min(8).max(180), body: z.string().trim().min(30).max(8000) })).mutation(async ({ ctx, input }) => {
      await requireActiveMember(ctx.user.email);
      const db = await getDb();
      if (!db) throw new TRPCError({ code: "SERVICE_UNAVAILABLE" });
      await db.insert(forumPosts).values({ authorId: ctx.user.id, title: input.title, body: input.body, status: "pending" });
      return { success: true, moderated: true } as const;
    }),
  }),
});
export type AppRouter = typeof appRouter;
