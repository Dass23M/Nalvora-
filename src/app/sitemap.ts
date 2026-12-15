import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { caseStudies } from "@/data/case-studies";
import { teamMembers } from "@/data/team";
import { getPublishedBlogPosts } from "@/lib/services/blog.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;
  const lastModified = new Date("2026-12-15T00:00:00Z");
  const posts = await getPublishedBlogPosts();

  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/book-an-appointment",
    "/review",
    "/service",
    "/case-studies",
    "/team",
    "/blog",
    "/legal-pages/privacy-policy",
    "/legal-pages/terms-and-conditions",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${baseUrl}/service/${s.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const caseStudyRoutes = caseStudies.map((cs) => ({
    url: `${baseUrl}/case-studies/${cs.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const teamRoutes = teamMembers.map((m) => ({
    url: `${baseUrl}/team/${m.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const blogRoutes = posts.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: b.updatedAt ?? lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...caseStudyRoutes,
    ...teamRoutes,
    ...blogRoutes,
  ];
}
