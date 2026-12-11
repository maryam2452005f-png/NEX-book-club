import { describe, expect, it } from "vitest";
import { isSiteAdmin } from "./_core/adminAuth";
import { applicationInput } from "./routers";

describe("site administrator allowlist", () => {
  it("accepts only the three configured identities, case-insensitively", () => {
    expect(isSiteAdmin("muhammedeldesouki@gmail.com")).toBe(true);
    expect(isSiteAdmin("NEX.EGYPT@GMAIL.COM")).toBe(true);
    expect(isSiteAdmin("auvenza1egypt@gmail.com")).toBe(true);
    expect(isSiteAdmin("someone@example.com")).toBe(false);
    expect(isSiteAdmin(null)).toBe(false);
  });
});

describe("native registration validation", () => {
  const base = {
    fullName: "قارئة جديدة", phone: "+201000000000", email: "reader@gmail.com", age: 18,
    educationalStage: "جامعة", readingHabits: "أقرأ أحيانًا", interests: "الروايات والتاريخ",
    recentBook: "", favoriteAuthor: "", participationReadiness: "مستعد", readingLanguage: "العربية",
    expectedBenefits: "تبادل الأفكار", volunteerInterest: false, availability: "الجمعة مساءً",
    referralSource: "مجموعة النادي", agreedToRules: true,
  };
  it("accepts an adult who completes the form", () => {
    expect(applicationInput.safeParse(base).success).toBe(true);
  });
  it("rejects a submission below 18 server-side", () => {
    expect(applicationInput.safeParse({ ...base, age: 17 }).success).toBe(false);
  });
  it("requires agreement to club rules and data policy", () => {
    expect(applicationInput.safeParse({ ...base, agreedToRules: false }).success).toBe(false);
  });
});
