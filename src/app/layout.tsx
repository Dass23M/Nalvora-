import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Nalvora — Counseling & Mental Health Care | A New Beginning For Change",
    template: "%s | Nalvora",
  },
  description: siteConfig.description,
  applicationName: "Nalvora",
  keywords: [
    "Nalvora",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Nalvora — Counseling & Mental Health Care | A New Beginning For Change",
    description: siteConfig.description,
    images: [
      {
        url: "/images/home-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nalvora — A New Beginning For Change",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nalvora — Counseling & Mental Health Care",
    description: siteConfig.description,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: siteConfig.name,
    alternateName: "Nalvora — A New Beginning For Change",
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    areaServed: ["Sri Lanka", "Worldwide"],
    priceRange: "LKR 3,000 - 10,000",
    availableService: {
      "@type": "MedicalTherapy",
      name: "Online Counseling & Mental Health Care",
    },
    openingHours: ["Mo-Fr 08:00-19:30", "Sa 08:00-17:30"],
  };

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#1E3536]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
