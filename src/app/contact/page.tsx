import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppointmentForm } from "@/components/AppointmentForm";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";
import { getSiteSettings } from "@/lib/services/settings.service";
import { buildFaqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Nalvora's counseling team. Ask questions, explore FAQs, or schedule a confidential online consultation.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const faqJsonLd = buildFaqJsonLd(siteConfig.faqs);
  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Top Gradient Header + Overlapping Contact Layout */}
      <div
        className="pb-20 md:pb-24"
        style={{
          background:
            "linear-gradient(90deg, #FFFFFF 0%, #FAD6C8 48%, #FFFFFF 100%)",
        }}
      >
        <Navbar variant="transparent" />

        <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-8 md:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
            {/* Left Therapist Photo (Cols 1-6, Row 1) */}
            <HeroReveal className="lg:col-start-1 lg:col-end-7 lg:row-start-1">
              <div className="relative aspect-[4/4.5] w-full overflow-hidden">
                <Image
                  src="/images/contact-image.jpg"
                  alt="Counselor taking notes in a serene consultation room"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 660px"
                  className="object-cover"
                />
              </div>
            </HeroReveal>

            {/* Right Overlapping Coral-Framed Contact Form (Cols 6-12, Row 1) */}
            <HeroReveal
              delay={0.1}
              className="lg:col-start-6 lg:col-end-13 lg:row-start-1 mt-8 lg:mt-14 relative z-10"
            >
              <div
                className="p-7 sm:p-9 shadow-sm"
                style={{
                  background:
                    "linear-gradient(180deg, #F17C53 0%, #F7A98D 70%, #FFFFFF 100%)",
                }}
              >
                <AppointmentForm
                  mode="contact"
                  title="CONTACT OUR THERAPY TEAM"
                />
              </div>
            </HeroReveal>
          </div>
        </section>
      </div>

      {/* 4-Column Quick Contact Strip (Matching Framer Contact Page) */}
      <section className="bg-white py-16 md:py-20 border-b border-black/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <FadeUp className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-black/15 text-center">
            <div className="py-6 lg:py-2 px-6">
              <h2 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#1E3536]">
                WHERE TO FIND US
              </h2>
              <p className="mt-3 font-serif text-[17px] leading-relaxed text-[#526162] whitespace-pre-line">
                {settings.locationText}
              </p>
            </div>

            <div className="py-6 lg:py-2 px-6">
              <h2 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#1E3536]">
                SEND YOUR QUERIES
              </h2>
              <p className="mt-3">
                <a
                  href={`mailto:${settings.email}`}
                  className="font-serif text-[17px] text-[#526162] underline underline-offset-4 hover:text-[#F17C53] transition-colors break-all"
                >
                  {settings.email}
                </a>
              </p>
            </div>

            <div className="py-6 lg:py-2 px-6">
              <h2 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#1E3536]">
                TALK TO US DIRECTLY
              </h2>
              <p className="mt-3">
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="font-serif text-[17px] text-[#526162] underline underline-offset-4 hover:text-[#F17C53] transition-colors"
                >
                  {settings.phone}
                </a>
              </p>
            </div>

            <div className="py-6 lg:py-2 px-6">
              {settings.socials.length > 0 ? (
                <>
                  <h2 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#1E3536]">
                    CONNECT WITH US
                  </h2>
                  <div className="mt-3 flex items-center justify-center gap-6">
                    {settings.socials.map((soc) => (
                      <a
                        key={soc.label}
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={soc.name}
                        className="text-[12px] tracking-widest font-medium text-[#F17C53] hover:text-[#1E3536] transition-colors"
                      >
                        {soc.label}
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#1E3536]">
                    OPENING HOURS
                  </h2>
                  <p className="mt-3 font-serif text-[16px] leading-relaxed text-[#526162]">
                    {settings.openingHours
                      .map((h) => `${h.label}: ${h.value}`)
                      .join(" · ")}
                  </p>
                </>
              )}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="faqs" className="bg-white py-16 md:py-24">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <FadeUp className="text-center">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
              COMMON QUESTIONS
            </p>
            <h2 className="mt-2 font-serif text-[32px] sm:text-[40px] text-[#1E3536] uppercase">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
              {siteConfig.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex items-center justify-between cursor-pointer list-none font-serif text-[19px] text-[#1E3536] group-hover:text-[#F17C53] transition-colors">
                    <span>{faq.question}</span>
                    <span className="text-[#F17C53] text-xl ml-4 group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#526162] pr-6">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </div>
  );
}
