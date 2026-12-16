import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { caseStudies } from "@/data/case-studies";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};

  return {
    title: cs.title,
    description: cs.summary,
    alternates: { canonical: `/case-studies/${cs.slug}` },
    openGraph: {
      title: cs.title,
      description: cs.summary,
      images: [cs.thumbnailLg],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
    { name: cs.title, path: `/case-studies/${cs.slug}` },
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar variant="white" />

      <main className="flex-1 bg-white py-16 md:py-24">
        <article className="max-w-[1040px] mx-auto px-5 sm:px-8">
          <HeroReveal>
            <Link
              href="/case-studies"
              className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium hover:underline"
            >
              ← ALL CASE STUDIES
            </Link>
            <div className="mt-4">
              <span className="inline-block bg-[#EFE096] text-[#1E3536] text-[12px] px-3 py-1">
                {cs.category}
              </span>
            </div>
            <h1 className="mt-4 font-serif text-[34px] sm:text-[48px] leading-[1.1] text-[#1E3536] uppercase">
              {cs.title}
            </h1>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#526162]">
              {cs.summary}
            </p>
          </HeroReveal>

          <HeroReveal delay={0.1} className="mt-10">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={cs.thumbnailLg}
                alt={cs.title}
                fill
                priority
                sizes="(max-width: 1040px) 100vw, 1040px"
                className="object-cover"
              />
            </div>
          </HeroReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeUp className="bg-[#FAF5DC]/60 p-7">
              <h2 className="font-serif text-[20px] text-[#1E3536] uppercase">
                THE CHALLENGE
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#526162]">
                {cs.challenge}
              </p>
            </FadeUp>
            <FadeUp delay={0.08} className="bg-[#EFE096]/60 p-7">
              <h2 className="font-serif text-[20px] text-[#1E3536] uppercase">
                OUR APPROACH
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#526162]">
                {cs.solution}
              </p>
            </FadeUp>
            <FadeUp delay={0.16} className="bg-[#FCE1D6]/70 p-7">
              <h2 className="font-serif text-[20px] text-[#1E3536] uppercase">
                THE OUTCOME
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#526162]">
                {cs.outcome}
              </p>
            </FadeUp>
          </div>

          {cs.gallery && cs.gallery.length > 0 && (
            <FadeUp className="mt-14">
              <h2 className="font-serif text-[26px] text-[#1E3536] uppercase mb-6">
                SESSION GALLERY
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {cs.gallery.map((img, i) => (
                  <div
                    key={img}
                    className="relative aspect-[4/3] overflow-hidden"
                  >
                    <Image
                      src={img}
                      alt={`${cs.title} gallery photo ${i + 1}`}
                      fill
                      sizes="500px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </FadeUp>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
}
