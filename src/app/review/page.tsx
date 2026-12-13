import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { extendedReviews, reviewClientLogos } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Read words of encouragement and real client stories from Nalvora counseling and mental health care sessions.",
  alternates: { canonical: "/review" },
};

export default function ReviewsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="white" />

      <main className="flex-1">
        <section className="bg-[#FCE1D6] py-20 md:py-24">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <HeroReveal className="lg:col-span-6">
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
                TESTIMONIALS
              </p>
              <h1 className="mt-2 font-serif text-[38px] sm:text-[52px] leading-[1.08] text-[#1E3536] uppercase">
                WORDS OF ENCOURAGEMENT
              </h1>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#526162] max-w-lg">
                Hear from individuals, couples, and families who have walked
                their healing journey with our psychologists.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/review-image.jpg"
                  alt="Smiling client after a supportive session"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </div>
            </HeroReveal>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {extendedReviews.map((item, idx) => (
              <FadeUp key={item.name} delay={idx * 0.05}>
                <article className="bg-[#FAF5DC]/60 p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3.5 mb-5">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
                        <Image
                          src={item.avatar}
                          alt={item.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h2 className="text-[13px] font-medium tracking-wider uppercase text-[#1E3536]">
                          {item.name}
                        </h2>
                        {item.role && (
                          <p className="text-[12px] text-[#F17C53]">
                            {item.role}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="text-[14px] leading-[1.7] text-[#465152]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>

          {/* Partner Logos */}
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 mt-20 pt-12 border-t border-black/10">
            <p className="text-center text-[12px] tracking-[0.18em] uppercase text-[#526162] mb-8">
              TRUSTED BY COMMUNITY &amp; WELLNESS PARTNERS
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center opacity-75">
              {reviewClientLogos.map((logo) => (
                <Image
                  key={logo}
                  src={logo}
                  alt="Wellness partner logo"
                  width={120}
                  height={36}
                  className="h-8 w-auto object-contain invert"
                />
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/book-an-appointment"
                className="inline-block bg-[#F17C53] hover:bg-[#df6840] text-white text-[14px] font-medium px-8 py-3.5 transition-colors"
              >
                Book your first session
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
