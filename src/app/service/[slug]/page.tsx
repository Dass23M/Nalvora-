import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { services } from "@/data/services";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.shortDescription,
    alternates: { canonical: `/service/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.shortDescription,
      images: [service.thumbnail],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const serviceJsonLd = buildServiceJsonLd(service);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/service" },
    { name: service.title, path: `/service/${service.slug}` },
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceJsonLd, breadcrumbJsonLd]),
        }}
      />
      <Navbar variant="white" />

      <main className="flex-1">
        <section className="bg-[#FAF5DC] py-16 md:py-24">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <HeroReveal className="lg:col-span-6">
              <Link
                href="/service"
                className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium hover:underline"
              >
                ← ALL SERVICES
              </Link>
              <h1 className="mt-3 font-serif text-[36px] sm:text-[50px] leading-[1.08] text-[#1E3536] uppercase">
                {service.title}
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-[#526162]">
                {service.overview}
              </p>

              <div className="mt-6 flex flex-wrap gap-6 text-[13.5px] text-[#1E3536]">
                <div>
                  <span className="text-[#F17C53] font-medium">Duration: </span>
                  {service.duration}
                </div>
                <div>
                  <span className="text-[#F17C53] font-medium">Approach: </span>
                  {service.approach}
                </div>
              </div>

              <Link
                href="/book-an-appointment"
                className="mt-8 inline-block bg-[#F17C53] hover:bg-[#df6840] text-white text-[14px] font-medium px-8 py-3.5 transition-colors"
              >
                Book this consultation
              </Link>
            </HeroReveal>

            <HeroReveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src={service.thumbnail}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </div>
            </HeroReveal>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
            <FadeUp>
              <h2 className="font-serif text-[30px] text-[#1E3536] uppercase">
                HOW THIS THERAPY HELPS
              </h2>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                {service.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="bg-[#FAF5DC]/60 p-6 flex items-center gap-4"
                  >
                    <Image
                      src="/images/pricing-card-di8uuvzi.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="w-4 h-4 shrink-0"
                    />
                    <p className="text-[14.5px] text-[#1E3536]">{benefit}</p>
                  </div>
                ))}
              </div>
            </FadeUp>

            <div className="mt-20 pt-12 border-t border-black/10">
              <h2 className="font-serif text-[28px] text-[#1E3536] uppercase mb-8">
                OTHER SERVICES
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {otherServices.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/service/${item.slug}`}
                    className="bg-[#FAF5DC]/40 hover:bg-[#EFE096]/60 p-7 transition-colors block"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={36}
                      height={36}
                      className="w-9 h-9 mb-4"
                    />
                    <h3 className="font-serif text-[19px] text-[#1E3536] uppercase">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-[#526162]">
                      {item.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
