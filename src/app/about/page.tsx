import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Nalvora's mission — A New Beginning For Change — our compassionate counselors, and our commitment to personalized mental health care.",
  alternates: { canonical: "/about" },
};

const values = [
  "Empathetic, non-judgmental care tailored to every individual",
  "Evidence-based therapeutic methods grounded in clinical research",
  "Strict confidentiality and ethical mental health standards",
  "Inclusive support for individuals, couples, families, and children",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="white" />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#1E3838] text-white py-20 md:py-28 relative overflow-hidden">
          <Image
            src="/images/about-image.svg"
            alt=""
            width={360}
            height={480}
            aria-hidden="true"
            className="pointer-events-none select-none hidden md:block absolute right-0 top-0 h-full w-auto opacity-20"
          />
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <HeroReveal className="lg:col-span-6">
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#F2DF8D] font-medium">
                ABOUT NALVORA
              </p>
              <h1 className="mt-3 font-serif text-[38px] sm:text-[52px] leading-[1.08] uppercase">
                WALKING ALONGSIDE YOU TOWARD{" "}
                <span className="font-script text-[#F2DF8D] lowercase text-[1.15em] font-normal">
                  healing
                </span>
              </h1>
              <p className="mt-5 text-[14.5px] leading-[1.75] text-white/80 max-w-xl">
                With over 15 years of clinical counseling experience, Nalvora is
                dedicated to fostering resilient minds and flourishing hearts.
                Our multidisciplinary team of counselors and psychologists brings
                warmth, evidence-based care, and genuine human connection to
                every online session.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/book-an-appointment"
                  className="bg-[#F17C53] hover:bg-[#df6840] text-white text-[14px] font-medium px-7 py-3.5 transition-colors"
                >
                  Book a consultation
                </Link>
                <Link
                  href="/team"
                  className="border border-white/30 hover:border-white text-white text-[14px] px-7 py-3.5 transition-colors"
                >
                  Meet our team
                </Link>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.12} className="lg:col-span-6">
              <div className="relative aspect-[4/3.2] w-full overflow-hidden">
                <Image
                  src="/images/about-image.jpg"
                  alt="Warm and serene therapy consultation room"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </div>
            </HeroReveal>
          </div>
        </section>

        {/* Values & Gallery */}
        <section className="bg-[#FAF5DC]/50 py-20 md:py-28">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <FadeUp className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/about-image-3.jpg"
                  alt="Therapist supporting a client"
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden mt-8">
                <Image
                  src="/images/about-image-4.jpg"
                  alt="Calm counseling environment"
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-6">
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
                OUR PHILOSOPHY
              </p>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] leading-[1.12] text-[#1E3536] uppercase">
                A SAFE SPACE FOR LASTING GROWTH
              </h2>
              <p className="mt-4 text-[14px] leading-relaxed text-[#526162]">
                We believe mental healthcare should feel accessible, dignified,
                and deeply personal. Every client is met with respect, cultural
                sensitivity, and a tailored plan that honors their pace.
              </p>

              <ul className="mt-7 space-y-3.5">
                {values.map((val) => (
                  <li
                    key={val}
                    className="flex items-start gap-3 text-[14px] text-[#1E3536]"
                  >
                    <Image
                      src="/images/list-item-xcrykolea.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="w-4 h-4 mt-1 shrink-0"
                    />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
        </section>

        {/* Studio & Community */}
        <section className="bg-white py-20">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeUp>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/about-image-2.jpg"
                  alt="Family therapy session"
                  fill
                  sizes="420px"
                  className="object-cover"
                />
              </div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/about-image-5.jpg"
                  alt="Individual mindfulness session"
                  fill
                  sizes="420px"
                  className="object-cover"
                />
              </div>
            </FadeUp>
            <FadeUp delay={0.16}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/about-image-6.jpg"
                  alt="Supportive counseling dialogue"
                  fill
                  sizes="420px"
                  className="object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
