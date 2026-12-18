import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Psychology Consultation Services",
  description:
    "Explore Couple Therapy, Family Therapy, Group Therapy, Child Counselling, Depression Counselling, and Anxiety & Stress Counselling.",
  alternates: { canonical: "/service" },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="white" />

      <main className="flex-1">
        <section
          className="pt-16 pb-24"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 0%, #FDF8DF 25%, #EFE096 100%)",
          }}
        >
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
            <HeroReveal className="text-center max-w-3xl mx-auto">
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
                OUR SERVICES
              </p>
              <h1 className="mt-2 font-serif text-[38px] sm:text-[52px] leading-[1.08] text-[#1E3536] uppercase">
                PSYCHOLOGY CONSULTATION SERVICES
              </h1>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#526162]">
                Compassionate, evidence-based care designed around your unique
                emotional needs, goals, and stage of life.
              </p>
            </HeroReveal>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 lg:gap-y-20">
              {services.map((service, idx) => (
                <FadeUp key={service.slug} delay={idx * 0.05} className="h-full">
                  <Link
                    href={`/service/${service.slug}`}
                    className="group flex flex-col h-full"
                  >
                    <div className="mx-5 -mb-12 relative z-10 shrink-0 overflow-hidden aspect-[3/2] shadow-sm">
                      <Image
                        src={service.thumbnail}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="bg-white pt-18 pb-10 px-6 text-center flex-1 flex flex-col items-center transition-shadow duration-300 group-hover:shadow-md">
                      <Image
                        src={service.icon}
                        alt=""
                        width={44}
                        height={44}
                        className="w-11 h-11 mb-4"
                      />
                      <h2 className="font-serif text-[20px] text-[#1E3536] uppercase tracking-wide group-hover:text-[#F17C53] transition-colors">
                        {service.title}
                      </h2>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#526162] max-w-xs">
                        {service.shortDescription}
                      </p>
                    </div>
                  </Link>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
