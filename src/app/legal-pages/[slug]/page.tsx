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
        heading: "1. Practice Identity & Scope",
        body: `${siteConfig.name} ("A New Beginning For Change") is a Sri Lanka-based online counseling and mental health care service. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit our website or book an online consultation.`,
      },
      {
        heading: "2. Information We Collect",
        body: "When you submit a contact inquiry or appointment request, we collect your full name, email address, optional phone number, preferred counseling service, preferred date and time, and any message you voluntarily provide.",
      },
      {
        heading: "3. Client Confidentiality & Ethical Exceptions",
        body: "All counseling inquiries, session discussions, and client records are held in strict professional confidence. We do not disclose your information to family members, employers, or third parties without your explicit consent, except where required by Sri Lankan law or when there is an imminent risk of serious harm to yourself, another person, or a child.",
      },
      {
        heading: "4. Data Protection, Storage & Your Rights",
        body: `We handle personal data in accordance with the principles of Sri Lanka's Personal Data Protection Act No. 9 of 2022 (PDPA). We never sell, rent, or trade your personal details. You may request access to, correction of, or deletion of your inquiry records at any time by contacting ${siteConfig.email} or ${siteConfig.phone}.`,
      },
    ],
  },
  "terms-and-conditions": {
    title: "TERMS & CONDITIONS",
    updated: "December 2026",
    sections: [
      {
        heading: "1. Scope of Online Counseling Services",
        body: `${siteConfig.name} provides scheduled online psychological counseling and emotional support sessions. Website content is for informational and booking purposes only and does not replace emergency psychiatric hospitalization or urgent medical diagnosis.`,
      },
      {
        heading: "2. Mental Health Emergency & Crisis Disclaimer",
        body: "Nalvora does not provide 24/7 crisis intervention or emergency medical care. If you or someone near you is experiencing suicidal thoughts, severe distress, or immediate danger in Sri Lanka, please contact emergency services immediately: 1926 (National Institute of Mental Health Helpline), 1333 (CCCline Emotional Support), 1990 (Suwa Seriya Ambulance), or 119 (Police Emergency). If you are outside Sri Lanka, please contact your local emergency number.",
      },
      {
        heading: "3. Booking Confirmation, Fees & 24-Hour Cancellation Policy",
        body: "Appointment requests are confirmed by our care coordinator within 24 hours. Session fees are listed in Sri Lankan Rupees (LKR) with approximate USD equivalents for international clients. Please provide at least 24 hours' notice to reschedule or cancel a confirmed session; late cancellations or missed appointments without prior notice may be subject to the session fee.",
      },
      {
        heading: "4. Telehealth Privacy & Client Conduct",
        body: "To protect your privacy during online video sessions, please join from a quiet, private space with a stable internet connection. Recording audio or video of counseling sessions by either party without prior written consent is strictly prohibited.",
      },
      {
        heading: "5. Intellectual Property & Governing Law",
        body: `All branding, logos, text, and materials on this website belong to ${siteConfig.name} and may not be reproduced without written permission. These terms are governed by the laws of the Democratic Socialist Republic of Sri Lanka.`,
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

            {/* Prominent Crisis & Emergency Helpline Notice */}
            <aside className="bg-[#FCE1D6]/70 border-l-4 border-[#F17C53] p-6 mt-10">
              <h2 className="font-serif text-[18px] text-[#1E3536] uppercase">
                EMERGENCY &amp; CRISIS SUPPORT (SRI LANKA)
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#465152]">
                If you are in immediate crisis or need urgent emotional
                support, please reach out to a 24-hour emergency helpline right
                away:
              </p>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13.5px] text-[#1E3536] font-medium">
                <li>• 1926 — National Mental Health Helpline (NIMH)</li>
                <li>• 1333 — CCCline Emotional Support</li>
                <li>• 1990 — Suwa Seriya Emergency Ambulance</li>
                <li>• 119 — Sri Lanka Police Emergency</li>
              </ul>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
