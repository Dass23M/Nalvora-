import { unstable_cache } from "next/cache";
import { getPrisma } from "@/lib/db";
import { siteConfig } from "@/data/site";

export interface DynamicSiteSettings {
  brandName: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  phone: string;
  email: string;
  locationText: string;
  openingHours: { label: string; value: string }[];
  socials: { label: string; href: string; name: string }[];
  pricingPlans: {
    name: string;
    price: string;
    usdEquivalent: string;
    period: string;
    features: string[];
  }[];
  heroSubtitle: string;
  yearsExperience: string;
  aboutBannerHeading: string;
  aboutBannerSub: string;
  aboutBannerBody: string;
}

export const defaultDynamicSettings: DynamicSiteSettings = {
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
};

async function fetchSiteSettingsUncached(): Promise<DynamicSiteSettings> {
  const prisma = getPrisma();
  if (!prisma) {
    return defaultDynamicSettings;
  }

  try {
    const row = await prisma.siteSettings.findUnique({
      where: { id: "default" },
    });

    if (!row) {
      return defaultDynamicSettings;
    }

    return {
      brandName: row.brandName,
      tagline: row.tagline,
      seoTitle: row.seoTitle,
      seoDescription: row.seoDescription,
      phone: row.phone,
      email: row.email,
      locationText: row.locationText,
      openingHours: Array.isArray(row.openingHours)
        ? (row.openingHours as DynamicSiteSettings["openingHours"])
        : defaultDynamicSettings.openingHours,
      socials: Array.isArray(row.socials)
        ? (row.socials as DynamicSiteSettings["socials"])
        : defaultDynamicSettings.socials,
      pricingPlans: Array.isArray(row.pricingPlans)
        ? (row.pricingPlans as DynamicSiteSettings["pricingPlans"])
        : defaultDynamicSettings.pricingPlans,
      heroSubtitle: row.heroSubtitle,
      yearsExperience: row.yearsExperience,
      aboutBannerHeading: row.aboutBannerHeading,
      aboutBannerSub: row.aboutBannerSub,
      aboutBannerBody: row.aboutBannerBody,
    };
  } catch (err) {
    console.error("Failed to fetch site settings from DB:", err);
    return defaultDynamicSettings;
  }
}

export const getSiteSettings = unstable_cache(
  fetchSiteSettingsUncached,
  ["site-settings"],
  {
    tags: ["site-settings"],
    revalidate: 300,
  }
);

export async function upsertSiteSettings(data: DynamicSiteSettings) {
  const prisma = getPrisma();
  if (!prisma) {
    throw new Error("Database is not configured.");
  }

  return prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {
      brandName: data.brandName,
      tagline: data.tagline,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
      phone: data.phone,
      email: data.email,
      locationText: data.locationText,
      openingHours: data.openingHours,
      socials: data.socials,
      pricingPlans: data.pricingPlans,
      heroSubtitle: data.heroSubtitle,
      yearsExperience: data.yearsExperience,
      aboutBannerHeading: data.aboutBannerHeading,
      aboutBannerSub: data.aboutBannerSub,
      aboutBannerBody: data.aboutBannerBody,
    },
    create: {
      id: "default",
      brandName: data.brandName,
      tagline: data.tagline,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
      phone: data.phone,
      email: data.email,
      locationText: data.locationText,
      openingHours: data.openingHours,
      socials: data.socials,
      pricingPlans: data.pricingPlans,
      heroSubtitle: data.heroSubtitle,
      yearsExperience: data.yearsExperience,
      aboutBannerHeading: data.aboutBannerHeading,
      aboutBannerSub: data.aboutBannerSub,
      aboutBannerBody: data.aboutBannerBody,
    },
  });
}
