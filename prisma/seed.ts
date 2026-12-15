import { config as loadEnv } from "dotenv";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { siteConfig } from "../src/data/site";
import { blogPosts } from "../src/data/blog";

loadEnv({ path: ".env.local" });
loadEnv();

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is required to run the seed script.");
  }

  const adapter = new PrismaNeon({ connectionString });
  const prisma = new PrismaClient({ adapter });

  try {
    // 1. Seed default Admin user
    const adminEmail =
      process.env.ADMIN_EMAIL?.trim() || "hellonalvora@gmail.com";
    const adminPassword =
      process.env.ADMIN_PASSWORD?.trim() || "NalvoraAdmin!2026";
    const passwordHash = await bcrypt.hash(adminPassword, 12);

    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: {},
      create: {
        email: adminEmail,
        name: "Nalvora Admin",
        passwordHash,
        role: "ADMIN",
      },
    });

    // 2. Seed default SiteSettings
    await prisma.siteSettings.upsert({
      where: { id: "default" },
      update: {},
      create: {
        id: "default",
        brandName: siteConfig.name,
        tagline: siteConfig.tagline,
        seoTitle:
          "Nalvora — Counseling & Mental Health Care | A New Beginning For Change",
        seoDescription: siteConfig.description,
        phone: siteConfig.phone,
        email: siteConfig.email,
        locationText: siteConfig.address,
        openingHours: siteConfig.openingHours,
        socials: siteConfig.socials,
        pricingPlans: siteConfig.pricingPlans,
        heroSubtitle:
          "Compassionate online counseling — a new beginning for change.",
        yearsExperience: "15",
        aboutBannerHeading: "A SAFE SPACE FOR HEALING AND LASTING CHANGE",
        aboutBannerSub:
          "CONFIDENTIAL ONLINE COUNSELING BUILT ON EMPATHY, TRUST, AND EVIDENCE-BASED CARE",
        aboutBannerBody:
          "At Nalvora, you are more than just an appointment – you are heard, supported, and respected. Whether you're navigating anxiety, relationship challenges, family transitions, or personal growth, our experienced counselors walk alongside you toward a brighter, healthier chapter.",
      },
    });

    // 3. Seed existing BlogPosts
    for (const post of blogPosts) {
      await prisma.blogPost.upsert({
        where: { slug: post.slug },
        update: {},
        create: {
          slug: post.slug,
          title: post.title,
          category: post.category,
          author: post.author,
          readTime: post.readTime,
          dateLabel: post.date,
          excerpt: post.excerpt,
          paragraphs: post.paragraphs,
          thumbnail: post.thumbnail,
          thumbnailLg: post.thumbnailLg,
          contentImage: post.contentImage ?? null,
          metaTitle: post.title,
          metaDescription: post.excerpt,
          published: true,
        },
      });
    }

    console.log("Seed completed successfully.");
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
