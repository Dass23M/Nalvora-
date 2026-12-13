import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppointmentForm } from "@/components/AppointmentForm";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Nalvora's counseling team. Ask questions, explore FAQs, or schedule a confidential online consultation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Gradient Header + Overlapping Contact Layout */}
      <div
        className="pb-24"
        style={{
          background:
            "linear-gradient(90deg, #FAD4C5 0%, #FDE7DF 45%, #FFFFFF 100%)",
        }}
      >
        <Navbar variant="transparent" />

        <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 md:pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
            {/* Left Therapist Photo */}
            <HeroReveal className="lg:col-span-6">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden">
                <Image
                  src="/images/contact-image.jpg"
                  alt="Therapist taking notes in a serene consultation room"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </div>
            </HeroReveal>

            {/* Right Overlapping Coral-Framed Contact Form */}
            <HeroReveal
              delay={0.1}
              className="lg:col-span-7 lg:-ml-16 lg:mt-14 relative z-10"
            >
              <div
                className="p-6 sm:p-8 shadow-sm"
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

      {/* Clinic Details + FAQs Section */}
      <section id="faqs" className="bg-white py-20 md:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <FadeUp className="lg:col-span-4 space-y-8">
            <div>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
                VISIT OR CALL
              </p>
              <h2 className="mt-2 font-serif text-[32px] text-[#1E3536] uppercase">
                CLINIC INFORMATION
              </h2>
            </div>

            <div>
              <h3 className="font-serif text-[17px] text-[#1E3536] uppercase">
                OPENING HOURS
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-[13.5px] text-[#526162]">
                {siteConfig.openingHours.map((item) => (
                  <li key={item.label}>
                    {item.label}: {item.value}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-[17px] text-[#1E3536] uppercase">
                DIRECT CONTACT
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[#526162]">
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#F17C53] underline underline-offset-4"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p className="mt-1.5 text-[13.5px] text-[#526162]">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-[#F17C53] underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>

            <div>
              <h3 className="font-serif text-[17px] text-[#1E3536] uppercase">
                LOCATION
              </h3>
              <p className="mt-2.5 text-[13.5px] text-[#526162] whitespace-pre-line leading-relaxed">
                {siteConfig.address}
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-8">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
              COMMON QUESTIONS
            </p>
            <h2 className="mt-2 font-serif text-[32px] text-[#1E3536] uppercase">
              FREQUENTLY ASKED QUESTIONS
            </h2>

            <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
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
