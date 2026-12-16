import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { teamMembers } from "@/data/team";
import { getSiteSettings } from "@/lib/services/settings.service";
import { getPublishedBlogPosts } from "@/lib/services/blog.service";

export async function GET() {
  const [settings, posts] = await Promise.all([
    getSiteSettings(),
    getPublishedBlogPosts(),
  ]);

  const baseUrl = siteConfig.url;

  const lines: string[] = [
    `# ${settings.brandName} — ${settings.tagline}`,
    "",
    `> ${settings.seoDescription}`,
    "",
    "## Practice Overview",
    `- Brand: ${settings.brandName} (${settings.tagline})`,
    `- Service Mode: ${settings.locationText.replace(/\n/g, " — ")}`,
    `- Experience: ${settings.yearsExperience}+ Years`,
    `- Phone / WhatsApp: ${settings.phone}`,
    `- Email: ${settings.email}`,
    `- Opening Hours: ${settings.openingHours.map((h) => `${h.label}: ${h.value}`).join("; ")}`,
    `- Booking URL: ${baseUrl}/book-an-appointment`,
    `- Contact URL: ${baseUrl}/contact`,
    "",
    "## Session Pricing (Sri Lanka LKR & International USD)",
    ...settings.pricingPlans.map(
      (p) =>
        `- ${p.name}: ${p.price} ${p.period} (Approx. ${p.usdEquivalent}) — ${p.features.join(", ")}`
    ),
    "",
    "## Counseling & Therapy Services",
    ...services.map(
      (s) =>
        `- [${s.title}](${baseUrl}/service/${s.slug}): ${s.shortDescription} (Duration: ${s.duration}; Approach: ${s.approach})`
    ),
    "",
    "## Counselors & Specialists",
    ...teamMembers.map(
      (m) =>
        `- [${m.name}](${baseUrl}/team/${m.slug}) — ${m.role} (${m.experience}): ${m.bio}`
    ),
    "",
    "## Frequently Asked Questions",
    ...siteConfig.faqs.map((f) => `- **${f.question}** ${f.answer}`),
    "",
    "## Mental Wellness Articles",
    ...posts.map(
      (p) => `- [${p.title}](${baseUrl}/blog/${p.slug}): ${p.excerpt}`
    ),
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
