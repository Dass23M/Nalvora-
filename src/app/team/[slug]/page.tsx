import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroReveal } from "@/components/MotionPrimitives";
import { teamMembers } from "@/data/team";
import { buildBreadcrumbJsonLd, buildPersonJsonLd } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return teamMembers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);
  if (!member) return {};

  return {
    title: `${member.name} — ${member.role}`,
    description: member.bio,
    alternates: { canonical: `/team/${member.slug}` },
    openGraph: {
      title: `${member.name} — ${member.role}`,
      description: member.bio,
      images: [member.image],
    },
  };
}

export default async function TeamMemberDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);
  if (!member) notFound();

  const personJsonLd = buildPersonJsonLd(member);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Team", path: "/team" },
    { name: member.name, path: `/team/${member.slug}` },
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personJsonLd, breadcrumbJsonLd]),
        }}
      />
      <Navbar variant="white" />

      <main className="flex-1 bg-white py-16 md:py-24">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <HeroReveal className="lg:col-span-5">
            <div className="relative aspect-[4/4.8] w-full overflow-hidden">
              <Image
                src={member.image}
                alt={member.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 460px"
                className={`object-cover ${member.imageClassName || "object-top"}`}
              />
            </div>
          </HeroReveal>

          <HeroReveal delay={0.1} className="lg:col-span-7">
            <Link
              href="/team"
              className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium hover:underline"
            >
              ← ALL TEAM MEMBERS
            </Link>
            <h1 className="mt-3 font-serif text-[36px] sm:text-[48px] text-[#1E3536]">
              {member.name}
            </h1>
            <p className="mt-1 text-[15px] text-[#F17C53] font-medium">
              {member.role} · {member.experience}
            </p>
            <p className="mt-6 text-[15px] leading-[1.75] text-[#526162]">
              {member.bio}
            </p>

            <div className="mt-8 bg-[#FAF5DC]/60 p-6">
              <h2 className="font-serif text-[19px] text-[#1E3536] uppercase">
                SPECIALTY &amp; CREDENTIALS
              </h2>
              <p className="mt-2 text-[14px] text-[#1E3536]">
                Primary Focus: {member.specialty}
              </p>
              <ul className="mt-3 space-y-2">
                {member.credentials.map((cred) => (
                  <li
                    key={cred}
                    className="flex items-center gap-2.5 text-[13.5px] text-[#526162]"
                  >
                    <Image
                      src="/images/pricing-card-di8uuvzi.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="w-3.5 h-3.5 shrink-0"
                    />
                    {cred}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/book-an-appointment"
              className="mt-8 inline-block bg-[#F17C53] hover:bg-[#df6840] text-white text-[14px] font-medium px-8 py-3.5 transition-colors"
            >
              Book a session with {member.name}
            </Link>
          </HeroReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
