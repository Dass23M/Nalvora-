import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppointmentForm } from "@/components/AppointmentForm";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { getSiteSettings } from "@/lib/services/settings.service";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Schedule your counseling or therapy consultation online. Choose your preferred service, date, and time with Nalvora.",
  alternates: { canonical: "/book-an-appointment" },
};

const methodSteps = [
  {
    number: "01",
    title: "CONSULTATIONS",
    description:
      "We understand that taking the first step towards therapy can be both courageous and daunting.",
    highlighted: false,
  },
  {
    number: "02",
    title: "CHOOSE PACKAGE",
    description:
      "Flexible and customizable therapy packages designed to meet your unique needs and preferences.",
    highlighted: true,
  },
  {
    number: "03",
    title: "GET SERVICE",
    description:
      "Comprehensive therapy services are tailored to support you on your journey toward healing, growth, and well-being.",
    highlighted: false,
  },
];

export default async function BookAppointmentPage() {
  const settings = await getSiteSettings();
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Gradient Header + Form */}
      <div
        className="pb-20"
        style={{
          background:
            "linear-gradient(180deg, #EFE096 0%, #D4CFC0 42%, #C7CBC7 100%)",
        }}
      >
        <Navbar variant="transparent" />

        <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 md:pt-14">
          <HeroReveal className="text-center max-w-2xl mx-auto">
            <h1 className="font-serif text-[38px] sm:text-[52px] lg:text-[58px] leading-[1.06] text-[#1E3536] uppercase">
              BOOK YOUR
              <br />
              APPOINTMENT{" "}
              <span className="font-script text-[#F17C53] lowercase text-[1.15em] font-normal ml-1">
                now
              </span>
            </h1>
            <p className="mt-4 text-[14px] leading-relaxed text-[#465152]">
              Your journey to total wellness starts right here, right now.
              Don&apos;t hesitate, book your appointment and take control of
              your health today.
            </p>
          </HeroReveal>

          <HeroReveal delay={0.12} className="mt-10 max-w-[780px] mx-auto">
            <div className="shadow-sm">
              <AppointmentForm mode="appointment" />
            </div>
          </HeroReveal>
        </section>
      </div>

      {/* Our Session Section */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeUp className="lg:col-span-6">
            <div className="relative aspect-[4/3.4] w-full overflow-hidden">
              <Image
                src="/images/book-an-appointment-image.jpg"
                alt="Child therapy session with a compassionate specialist"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover"
              />
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-6 lg:pl-6">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
              OUR SESSION
            </p>
            <h2 className="mt-2 font-serif text-[34px] sm:text-[46px] leading-[1.1] text-[#1E3536] uppercase">
              EVERYONE DESERVES
              <br />
              OUR{" "}
              <span className="font-script text-[#F17C53] lowercase text-[1.15em] font-normal">
                special care
              </span>
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="font-serif text-[17px] text-[#1E3536] uppercase tracking-wide">
                  OPENING HOURS:
                </h3>
                <ul className="mt-3 space-y-2 text-[13.5px] text-[#526162]">
                  {settings.openingHours.map((item) => (
                    <li key={item.label}>
                      {item.label} : {item.value}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-[17px] text-[#1E3536] uppercase tracking-wide">
                  CONTACT:
                </h3>
                <div className="mt-3 space-y-2 text-[13.5px] text-[#526162]">
                  <p>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      className="underline underline-offset-4 hover:text-[#F17C53] transition-colors"
                    >
                      {settings.phone}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="underline underline-offset-4 hover:text-[#F17C53] transition-colors"
                    >
                      {settings.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="sm:col-span-2">
                <h3 className="font-serif text-[17px] text-[#1E3536] uppercase tracking-wide">
                  LOCATION:
                </h3>
                <p className="mt-3 text-[13.5px] text-[#526162] whitespace-pre-line leading-relaxed">
                  {settings.locationText}
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Our Proven Therapeutic Method */}
      <section
        className="py-20 md:py-28"
        style={{
          background:
            "linear-gradient(90deg, #EFE096 0%, #FFFFFF 50%, #EFE096 100%)",
        }}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <FadeUp className="text-center">
            <h2 className="font-serif text-[32px] sm:text-[44px] text-[#1E3536] uppercase">
              OUR PROVEN THERAPEUTIC METHOD
            </h2>
          </FadeUp>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {methodSteps.map((step, idx) => (
              <FadeUp key={step.number} delay={idx * 0.08}>
                <div
                  className={`p-8 sm:p-10 text-center h-full ${
                    step.highlighted ? "bg-[#EFE096]" : "bg-white"
                  }`}
                >
                  <p className="text-[14px] font-medium text-[#F17C53]">
                    {step.number}
                  </p>
                  <h3 className="mt-3 font-serif text-[22px] text-[#1E3536] uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#526162]">
                    {step.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
