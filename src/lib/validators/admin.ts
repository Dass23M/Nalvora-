import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const blogPostSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters."),
  slug: z
    .string()
    .trim()
    .min(3)
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens."),
  category: z.string().trim().min(2, "Category is required."),
  author: z.string().trim().min(2, "Author is required."),
  readTime: z.string().trim().min(2).default("5 min read"),
  dateLabel: z.string().trim().min(3, "Date label is required."),
  excerpt: z.string().trim().min(20, "Excerpt should be at least 20 characters."),
  paragraphs: z
    .array(z.string().trim().min(1))
    .min(1, "At least one paragraph is required."),
  thumbnail: z.string().trim().min(1).default("/images/home-image-2.jpg"),
  thumbnailLg: z.string().trim().min(1).default("/images/home-image-2.jpg"),
  contentImage: z.string().trim().optional().nullable(),
  metaTitle: z.string().trim().max(70).optional().nullable(),
  metaDescription: z.string().trim().max(165).optional().nullable(),
  focusKeyword: z.string().trim().max(80).optional().nullable(),
  quickAnswer: z.string().trim().max(500).optional().nullable(),
  published: z.boolean().default(true),
});

export const updateSubmissionSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "SCHEDULED", "ARCHIVED"]),
  adminNotes: z.string().trim().max(2000).optional().nullable(),
});

export const siteSettingsSchema = z.object({
  brandName: z.string().trim().min(2),
  tagline: z.string().trim().min(2),
  seoTitle: z.string().trim().min(10).max(90),
  seoDescription: z.string().trim().min(30).max(220),
  phone: z.string().trim().min(5),
  email: z.string().trim().email(),
  locationText: z.string().trim().min(3),
  openingHours: z.array(
    z.object({
      label: z.string().trim().min(1),
      value: z.string().trim().min(1),
    })
  ),
  socials: z.array(
    z.object({
      label: z.string().trim().min(1),
      href: z.string().trim().url(),
      name: z.string().trim().min(1),
    })
  ),
  pricingPlans: z.array(
    z.object({
      name: z.string().trim().min(2),
      price: z.string().trim().min(1),
      usdEquivalent: z.string().trim().min(1),
      period: z.string().trim().min(1),
      features: z.array(z.string().trim().min(1)),
    })
  ),
  heroSubtitle: z.string().trim().min(5),
  yearsExperience: z.string().trim().min(1),
  aboutBannerHeading: z.string().trim().min(5),
  aboutBannerSub: z.string().trim().min(5),
  aboutBannerBody: z.string().trim().min(10),
});
