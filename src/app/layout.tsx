import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Therapy Care — Your Mental Health Matters",
    template: "%s | Therapy Care",
  },
  description: siteConfig.description,
  keywords: [
    "therapy care",
    "mental health",
    "psychology consultation",
    "couple therapy",
    "family therapy",
    "child counselling",
    "depression counselling",
    "anxiety counselling",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Therapy Care — Your Mental Health Matters",
    description: siteConfig.description,
    images: [
      {
        url: "/images/home-image.jpg",
        width: 1200,
        height: 630,
        alt: "Therapy Care — Compassionate Mental Health Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Therapy Care — Your Mental Health Matters",
    description: siteConfig.description,
    images: ["/images/home-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "4th Floor, Plot No.22,145, Murphy Canyon Rd.",
      addressLocality: "Las Vegas",
      addressCountry: "US",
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
