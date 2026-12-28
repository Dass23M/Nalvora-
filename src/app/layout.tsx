import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { getSiteSettings } from "@/lib/services/settings.service";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: settings.seoTitle,
      template: `%s | ${settings.brandName}`,
    },
    description: settings.seoDescription,
    applicationName: settings.brandName,
    keywords: [
      settings.brandName,
      "counseling",
      "mental health care",
      "psychology consultation",
      "therapy",
      "couple therapy",
      "family therapy",
      "child counselling",
      "depression counselling",
      "anxiety and stress counselling",
      "emotional well-being",
    ],
    alternates: {
      canonical: "/",
    },
    icons: {
      icon: [
        { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/favicon-96x96.png",
      apple: "/apple-icon.png",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteConfig.url,
      siteName: settings.brandName,
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: [
        {
          url: "/images/home-image.jpg",
          width: 1200,
          height: 630,
          alt: `${settings.brandName} — ${settings.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${settings.brandName} — Counseling & Mental Health Care`,
      description: settings.seoDescription,
      images: ["/images/home-image.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: settings.brandName,
    alternateName: `${settings.brandName} — ${settings.tagline}`,
    description: settings.seoDescription,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/icon.png`,
      width: 512,
      height: 512,
    },
    image: `${siteConfig.url}/images/nalvora-logo-transparent.png`,
    telephone: settings.phone,
    email: settings.email,
    areaServed: ["Sri Lanka", "Worldwide"],
    priceRange: "LKR 3,000 - 10,000",
    availableService: {
      "@type": "MedicalTherapy",
      name: "Online Counseling & Mental Health Care",
    },
    openingHours: ["Mo-Fr 08:00-19:30", "Sa 08:00-17:30"],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.brandName,
    alternateName: settings.tagline,
    url: siteConfig.url,
  };

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#1E3536]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
          }}
        />
        {children}
      </body>
    </html>
  );
}
