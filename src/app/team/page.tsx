import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "Our Team — Licensed Psychologists",
  description:
    "Meet our experienced team of clinical psychologists, family therapists, child specialists, and wellness counselors.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="white" />

      <main className="flex-1 bg-white py-16 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <HeroReveal className="max-w-3xl">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
              OUR SPECIALISTS
            </p>
            <h1 className="mt-2 font-serif text-[38px] sm:text-[52px] leading-[1.08] text-[#1E3536] uppercase">
              MEET OUR THERAPY TEAM
            </h1>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#526162]">
              Compassionate, board-certified psychologists dedicated to walking
              alongside you with warmth and clinical expertise.
            </p>
          </HeroReveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <FadeUp key={member.slug} delay={idx * 0.04}>
                <Link
                  href={`/team/${member.slug}`}
                  className="group block bg-[#FAF5DC]/45 hover:bg-[#EFE096]/60 transition-colors h-full"
                >
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden">
                    <div className="relative w-full h-full transition-transform duration-500 group-hover:scale-105">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                        className={`object-cover ${member.imageClassName || "object-top"}`}
                      />
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-[11.5px] tracking-wider uppercase text-[#F17C53] font-medium">
                      {member.experience} Experience
                    </p>
                    <h2 className="mt-1.5 font-serif text-[21px] text-[#1E3536] group-hover:text-[#F17C53] transition-colors">
                      {member.name}
                    </h2>
                    <p className="mt-1 text-[13px] text-[#526162]">
                      {member.role}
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
