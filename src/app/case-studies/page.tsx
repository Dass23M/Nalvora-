import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { caseStudies } from "@/data/case-studies";

export const metadata: Metadata = {
  title: "Case Studies — Healing Journey Highlights",
  description:
    "Explore real-world therapeutic journeys and clinical outcomes across child counselling, family therapy, mindfulness, and CBT.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="white" />

      <main className="flex-1 bg-white py-16 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <HeroReveal className="max-w-3xl">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
              CASE STUDIES
            </p>
            <h1 className="mt-2 font-serif text-[38px] sm:text-[52px] leading-[1.08] text-[#1E3536] uppercase">
              HEALING JOURNEY HIGHLIGHTS
            </h1>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#526162]">
              Discover how personalized, compassionate therapy helps clients
              build emotional resilience and meaningful connection.
            </p>
          </HeroReveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((cs, idx) => (
              <FadeUp key={cs.slug} delay={idx * 0.05}>
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="group block bg-[#EFE096]/60 hover:bg-[#EFE096] transition-colors h-full flex flex-col"
                >
                  <div className="relative aspect-[5/4] w-full overflow-hidden">
                    <Image
                      src={cs.thumbnail}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block bg-white text-[#1E3536] text-[12px] px-3 py-1">
                        {cs.category}
                      </span>
                      <h2 className="mt-4 font-serif text-[21px] leading-snug text-[#1E3536] uppercase group-hover:text-[#F17C53] transition-colors">
                        {cs.title}
                      </h2>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#465152]">
                        {cs.summary}
                      </p>
                    </div>
                    <p className="mt-5 text-[13px] font-medium text-[#1E3536] underline underline-offset-4">
                      Read case study
                    </p>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
