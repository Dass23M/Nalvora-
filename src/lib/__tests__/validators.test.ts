import { describe, expect, it } from "vitest";
import {
  blogPostSchema,
  loginSchema,
  updateSubmissionSchema,
} from "@/lib/validators/admin";

describe("Admin & Blog Zod Validators", () => {
  it("accepts valid login credentials", () => {
    const res = loginSchema.safeParse({
      email: "hellonalvora@gmail.com",
      password: "StrongPassword123!",
    });
    expect(res.success).toBe(true);
  });

  it("rejects short password on login", () => {
    const res = loginSchema.safeParse({
      email: "hellonalvora@gmail.com",
      password: "123",
    });
    expect(res.success).toBe(false);
  });

  it("validates blog slug format strictly", () => {
    const invalid = blogPostSchema.safeParse({
      title: "Mindfulness Tips",
      slug: "Invalid Slug With Spaces!",
      category: "Wellness",
      author: "Dinesh Pathirana",
      dateLabel: "December 16, 2026",
      excerpt: "Simple mindfulness habits for everyday emotional balance.",
      paragraphs: ["Paragraph one content."],
    });
    expect(invalid.success).toBe(false);

    const valid = blogPostSchema.safeParse({
      title: "Mindfulness Tips for Daily Calm",
      slug: "mindfulness-tips-daily-calm",
      category: "Wellness",
      author: "Dinesh Pathirana",
      dateLabel: "December 16, 2026",
      excerpt: "Simple mindfulness habits for everyday emotional balance.",
      paragraphs: ["Paragraph one content."],
    });
    expect(valid.success).toBe(true);
  });

  it("validates inquiry status transitions", () => {
    expect(
      updateSubmissionSchema.safeParse({ status: "SCHEDULED" }).success
    ).toBe(true);
    expect(
      updateSubmissionSchema.safeParse({ status: "INVALID_STATUS" }).success
    ).toBe(false);
  });
});
