import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroReveal } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";

const legalDocs: Record<
  string,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  "privacy-policy": {
    title: "PRIVACY POLICY",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you submit a contact or appointment request on Therapy Care, we collect your name, email address, optional phone number, preferred service, and any message you choose to share.",
      },
      {
        heading: "2. Confidentiality & Care",
        body: "We treat all inquiries and consultation details with strict confidentiality. Your contact information is used solely to coordinate your therapy session or respond to your questions.",
      },
      {
        heading: "3. Data Protection & Contact",
        body: `We never sell or rent your personal information to third parties. If you would like your inquiry records updated or removed, please contact us at ${siteConfig.email}.`,
      },
    ],
  },
  "terms-and-conditions": {
    title: "TERMS & CONDITIONS",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Use of Website",
        body: "The content on this website is provided for general informational and scheduling purposes and does not constitute emergency medical advice. If you are experiencing a crisis, please contact local emergency services immediately.",
      },
      {
        heading: "2. Appointments & Cancellations",
        body: "Scheduled consultations are confirmed by our care coordinator. We kindly request at least 24 hours notice for rescheduling or cancellations.",
      },
      {
        heading: "3. Intellectual Property",
        body: `All branding, text, and visual materials on this site belong to ${siteConfig.name} and may not be reproduced without prior written consent.`,
      },
    ],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(legalDocs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = legalDocs[slug];
  if (!doc) return {};

  return {
    title: doc.title,
    alternates: { canonical: `/legal-pages/${slug}` },
  };
}

export default async function LegalPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = legalDocs[slug];
  if (!doc) notFound();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="white" />

      <main className="flex-1 bg-white py-16 md:py-24">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8">
          <HeroReveal>
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
              LEGAL INFORMATION
            </p>
            <h1 className="mt-2 font-serif text-[36px] sm:text-[48px] text-[#1E3536] uppercase">
              {doc.title}
            </h1>
            <p className="mt-2 text-[13px] text-[#526162]">
              Last updated: {doc.updated}
            </p>
          </HeroReveal>

          <div className="mt-10 space-y-8 border-t border-black/10 pt-8">
            {doc.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-serif text-[22px] text-[#1E3536]">
                  {sec.heading}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.75] text-[#526162]">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
