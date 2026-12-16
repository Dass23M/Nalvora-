import { siteConfig } from "@/data/site";
import type { ServiceItem } from "@/data/services";
import type { TeamMember } from "@/data/team";

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceJsonLd(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.overview,
    serviceType: service.approach,
    provider: {
      "@type": "MedicalBusiness",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: ["Sri Lanka", "Worldwide"],
    url: `${siteConfig.url}/service/${service.slug}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "LKR",
      price: "3000",
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/book-an-appointment`,
    },
  };
}

export function buildPersonJsonLd(member: TeamMember) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    description: member.bio,
    image: `${siteConfig.url}${member.image}`,
    url: `${siteConfig.url}/team/${member.slug}`,
    knowsAbout: [member.specialty, ...member.credentials],
    worksFor: {
      "@type": "MedicalBusiness",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}
