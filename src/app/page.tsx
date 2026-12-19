import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppointmentForm } from "@/components/AppointmentForm";
import { FadeUp, HeroReveal } from "@/components/MotionPrimitives";
import { services } from "@/data/services";
import { caseStudies } from "@/data/case-studies";
import { testimonials } from "@/data/testimonials";
import { getSiteSettings } from "@/lib/services/settings.service";

export default async function HomePage() {
  const settings = await getSiteSettings();
  const featuredCase1 = caseStudies[0]; // Child counselling
  const featuredCase2 = caseStudies[1]; // Personal growth
  const featuredCase3 = caseStudies[2]; // Mental health

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="white" />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          aria-label="Hero"
          className="relative overflow-hidden lg:h-[650px] xl:h-[720px] flex items-stretch"
          style={{
            background:
              "linear-gradient(180deg, #223E3F 0%, #4E6261 45%, #B8BCBA 82%, #D5D7D4 100%)",
          }}
        >
          {/* Decorative Left & Right SVGs */}
          <Image
            src="/images/left-decoration.svg"
            alt=""
            width={180}
            height={500}
            aria-hidden="true"
            className="pointer-events-none select-none hidden md:block absolute left-0 top-0 h-full w-auto opacity-35 z-10"
          />
          <Image
            src="/images/right-decoration.svg"
            alt=""
            width={340}
            height={500}
            aria-hidden="true"
            className="pointer-events-none select-none hidden md:block absolute right-0 top-0 w-56 lg:w-[21%] lg:max-w-[340px] h-auto opacity-45 z-10"
          />

          {/* Full-Height Center-Right Hero Portrait (Flush Top to Bottom on Desktop) */}
          <div className="hidden lg:block absolute inset-y-0 left-[27.8%] w-[51.2%] z-10 overflow-hidden">
            <Image
              src="/images/nalvora-hero-counseling.jpg"
              alt="Calm woman sitting on a green sofa ready for online counseling at Nalvora"
              fill
              priority
              quality={95}
              sizes="52vw"
              className="object-cover object-[48%_20%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-[#223E3F]/55 via-[#223E3F]/15 to-transparent"
            />
          </div>

          <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-10 relative z-20 flex flex-col lg:flex-row justify-between">
            {/* Left Overlay Copy + Scroll Down (Desktop) */}
            <div className="pt-9 pb-5 sm:pt-12 sm:pb-6 lg:py-14 flex flex-col justify-between lg:w-[48%]">
              <div className="lg:mt-14 xl:mt-16 text-center lg:text-left">
                <HeroReveal delay={0.05}>
                  <h1 className="font-serif text-white text-[38px] sm:text-[54px] lg:text-[70px] xl:text-[82px] leading-[1.02] tracking-tight uppercase">
                    <span className="block lg:whitespace-nowrap">
                      YOUR MENTAL
                    </span>
                    <span className="block lg:whitespace-nowrap">
                      HEALTH{" "}
                      <span className="font-script text-[#F2DF8D] lowercase text-[1.22em] font-normal tracking-normal inline-block ml-1">
                        matters
                      </span>
                    </span>
                  </h1>
                </HeroReveal>

                <HeroReveal delay={0.18}>
                  <p className="mt-3.5 sm:mt-4 mx-auto lg:mx-0 text-white/95 text-[14px] sm:text-[15.5px] font-light tracking-wide max-w-md drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                    {settings.heroSubtitle}
                  </p>
                </HeroReveal>
              </div>

              <HeroReveal delay={0.3} className="hidden lg:block">
                <a
                  href="#services"
                  aria-label="Scroll down to services"
                  className="inline-flex items-center justify-center relative w-28 h-28 group"
                >
                  <Image
                    src="/images/scroll-down-button-image-2.svg"
                    alt="Scroll down"
                    width={112}
                    height={112}
                    className="w-28 h-28 animate-slow-spin"
                  />
                  <Image
                    src="/images/scroll-down-button-image.svg"
                    alt=""
                    width={24}
                    height={32}
                    className="w-5 h-7 absolute transition-transform duration-300 group-hover:translate-y-1"
                  />
                </a>
              </HeroReveal>
            </div>

            {/* Mobile/Tablet Complete Hero Image (Exact Native 3:2 Ratio — No Cropping) */}
            <div className="lg:hidden relative w-full max-w-[680px] mx-auto aspect-[3/2] my-1 overflow-hidden shadow-sm">
              <Image
                src="/images/nalvora-hero-counseling.jpg"
                alt="Calm woman sitting on a green sofa ready for online counseling at Nalvora"
                fill
                priority
                quality={95}
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover object-center"
              />
            </div>

            {/* Right Column: Years of Experience */}
            <div className="pt-5 pb-8 sm:pt-6 sm:pb-10 lg:pb-32 xl:pb-36 lg:pr-2 lg:self-end flex justify-center lg:justify-end lg:w-[20%]">
              <HeroReveal delay={0.25}>
                <div className="inline-flex flex-col items-center lg:items-end text-center lg:text-right">
                  <p className="font-serif text-[52px] sm:text-[60px] md:text-[68px] xl:text-[78px] leading-[0.92] tracking-tight tabular-nums text-[#1E3536]">
                    {settings.yearsExperience}
                  </p>
                  <span
                    aria-hidden="true"
                    className="w-10 h-px bg-[#1E3536]/40 my-2.5"
                  />
                  <p className="text-[11px] sm:text-[12px] tracking-[0.2em] leading-[1.45] uppercase text-[#1E3536] font-medium">
                    YEARS OF
                    <br />
                    EXPERIENCE
                  </p>
                </div>
              </HeroReveal>
            </div>
          </div>
        </section>

        {/* 2. SERVICES SECTION */}
        <section
          id="services"
          className="relative pt-16 md:pt-24 pb-24"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 0%, #FDF8DF 22%, #EFE096 65%, #EFE096 100%)",
          }}
        >
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
            <FadeUp className="text-center relative">
              <p
                aria-hidden="true"
                className="font-serif text-[64px] sm:text-[110px] lg:text-[165px] leading-none tracking-wide text-[#E5D384]/60 uppercase select-none"
              >
                SERVICES
              </p>
              <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.12] text-[#1E3536] uppercase -mt-4 sm:-mt-8 lg:-mt-12 relative z-10">
                PSYCHOLOGY &amp;
                <br />
                COUNSELING SERVICES
              </h2>
            </FadeUp>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 lg:gap-y-20">
              {services.map((service, idx) => (
                <FadeUp key={service.slug} delay={idx * 0.06} className="h-full">
                  <Link
                    href={`/service/${service.slug}`}
                    className="group flex flex-col h-full"
                  >
                    {/* Overlapping Image */}
                    <div className="mx-5 -mb-12 relative z-10 shrink-0 overflow-hidden aspect-[3/2] shadow-sm">
                      <Image
                        src={service.thumbnail}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* White Card Body */}
                    <div className="bg-white pt-18 pb-10 px-6 text-center flex-1 flex flex-col items-center transition-shadow duration-300 group-hover:shadow-md">
                      <Image
                        src={service.icon}
                        alt=""
                        width={44}
                        height={44}
                        className="w-11 h-11 mb-4"
                      />
                      <h3 className="font-serif text-[20px] text-[#1E3536] uppercase tracking-wide group-hover:text-[#F17C53] transition-colors">
                        {service.title}
                      </h3>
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

        {/* 3. HEALING JOURNEY HIGHLIGHTS (CASE STUDIES BENTO) */}
        <section className="bg-white py-20 md:py-28">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {/* Row 1, Col 1: Yellow Case Study Card */}
              <FadeUp delay={0.05}>
                <Link
                  href={`/case-studies/${featuredCase1.slug}`}
                  className="bg-[#EFE096] p-8 flex flex-col justify-between min-h-[340px] h-full group hover:bg-[#ebd982] transition-colors"
                >
                  <div>
                    <span className="inline-block bg-white text-[#1E3536] text-[12px] px-3 py-1">
                      {featuredCase1.category}
                    </span>
                  </div>
                  <div className="mt-10">
                    <h3 className="font-serif text-[22px] leading-snug text-[#1E3536] uppercase group-hover:text-[#F17C53] transition-colors">
                      {featuredCase1.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#465152]">
                      {featuredCase1.summary}
                    </p>
                  </div>
                </Link>
              </FadeUp>

              {/* Row 1, Col 2: Case Study Photo */}
              <FadeUp delay={0.1}>
                <Link
                  href={`/case-studies/${featuredCase1.slug}`}
                  className="block relative min-h-[340px] h-full overflow-hidden group"
                >
                  <Image
                    src={featuredCase1.thumbnail}
                    alt={featuredCase1.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              </FadeUp>

              {/* Row 1, Col 3: Section Heading */}
              <FadeUp
                delay={0.15}
                className="flex flex-col justify-between py-2 md:pl-4"
              >
                <h2 className="font-serif text-[38px] sm:text-[44px] lg:text-[50px] leading-[1.08] text-[#1E3536] uppercase">
                  HEALING
                  <br />
                  JOURNEY
                  <br />
                  HIGHLIGHTS
                </h2>
                <div className="mt-6">
                  <Link
                    href="/case-studies"
                    className="inline-flex items-center gap-2 text-[14px] font-medium text-[#1E3536] hover:text-[#F17C53] underline underline-offset-4 transition-colors"
                  >
                    Explore all case studies
                  </Link>
                </div>
              </FadeUp>

              {/* Row 2, Col 1: Photo */}
              <FadeUp delay={0.1}>
                <Link
                  href={`/case-studies/${featuredCase2.slug}`}
                  className="block relative min-h-[340px] h-full overflow-hidden group"
                >
                  <Image
                    src={featuredCase2.thumbnail}
                    alt={featuredCase2.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              </FadeUp>

              {/* Row 2, Col 2: Yellow Card 2 */}
              <FadeUp delay={0.15}>
                <Link
                  href={`/case-studies/${featuredCase2.slug}`}
                  className="bg-[#EFE096] p-8 flex flex-col justify-between min-h-[340px] h-full group hover:bg-[#ebd982] transition-colors"
                >
                  <div>
                    <span className="inline-block bg-white text-[#1E3536] text-[12px] px-3 py-1">
                      {featuredCase2.category}
                    </span>
                  </div>
                  <div className="mt-10">
                    <h3 className="font-serif text-[22px] leading-snug text-[#1E3536] uppercase group-hover:text-[#F17C53] transition-colors">
                      {featuredCase2.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#465152]">
                      {featuredCase2.summary}
                    </p>
                  </div>
                </Link>
              </FadeUp>

              {/* Row 2, Col 3: Yellow Card 3 */}
              <FadeUp delay={0.2}>
                <Link
                  href={`/case-studies/${featuredCase3.slug}`}
                  className="bg-[#EFE096] p-8 flex flex-col justify-between min-h-[340px] h-full group hover:bg-[#ebd982] transition-colors"
                >
                  <div>
                    <span className="inline-block bg-white text-[#1E3536] text-[12px] px-3 py-1">
                      {featuredCase3.category}
                    </span>
                  </div>
                  <div className="mt-10">
                    <h3 className="font-serif text-[22px] leading-snug text-[#1E3536] uppercase group-hover:text-[#F17C53] transition-colors">
                      {featuredCase3.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#465152]">
                      {featuredCase3.summary}
                    </p>
                  </div>
                </Link>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* 4. ABOUT / MISSION BANNER */}
        <section className="relative bg-[#1E3838] text-white py-20 md:py-28 overflow-hidden">
          <Image
            src="/images/home-image.svg"
            alt=""
            width={420}
            height={600}
            aria-hidden="true"
            className="pointer-events-none select-none hidden md:block absolute right-0 top-0 h-full w-auto opacity-25"
          />

          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 relative z-10">
            <FadeUp>
              <h2 className="font-serif text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.1] uppercase max-w-4xl">
                {settings.aboutBannerHeading}
              </h2>
            </FadeUp>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <FadeUp delay={0.1} className="lg:col-span-5">
                <div className="relative aspect-[4/3.4] w-full overflow-hidden">
                  <Image
                    src="/images/home-image-2.jpg"
                    alt="Therapist listening compassionately to a couple"
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                  />
                </div>
              </FadeUp>

              <FadeUp delay={0.2} className="lg:col-span-6 lg:col-start-7">
                <h3 className="text-[16px] sm:text-[18px] font-medium uppercase leading-relaxed tracking-wide text-white">
                  {settings.aboutBannerSub}
                </h3>
                <p className="mt-5 text-[14px] leading-[1.75] text-white/80">
                  {settings.aboutBannerBody}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    href="/about"
                    className="inline-block bg-[#F17C53] hover:bg-[#e06940] text-white text-[13.5px] font-medium px-6 py-3 transition-colors"
                  >
                    Learn more about us
                  </Link>
                  <Link
                    href="/team"
                    className="text-[13.5px] text-white/90 hover:text-[#F2DF8D] underline underline-offset-4 transition-colors"
                  >
                    Meet our psychologists
                  </Link>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* 5. TESTIMONIALS SECTION */}
        <section className="bg-[#FCE1D6] py-20 md:py-28 overflow-hidden">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
            <FadeUp className="text-center relative">
              <p
                aria-hidden="true"
                className="font-serif text-[48px] sm:text-[96px] lg:text-[148px] leading-none tracking-wide text-[#F4BCA7] uppercase select-none"
              >
                TESTIMONIALS
              </p>
              <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.12] text-[#1E3536] uppercase -mt-3 sm:-mt-7 lg:-mt-10 relative z-10">
                WORDS OF ENCOURAGEMENT
              </h2>
            </FadeUp>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {testimonials.map((item, idx) => (
                <FadeUp key={item.name} delay={idx * 0.08}>
                  <article
                    className={`bg-white p-6 sm:p-7 shadow-sm ${item.tilt} hover:rotate-0 hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
                          <Image
                            src={item.avatar}
                            alt={item.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <h3 className="text-[12.5px] font-medium tracking-wider uppercase text-[#1E3536]">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-[13.5px] leading-[1.65] text-[#526162]">
                        {item.quote}
                      </p>
                    </div>
                  </article>
                </FadeUp>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/review"
                className="inline-block text-[14px] text-[#1E3536] hover:text-[#F17C53] underline underline-offset-4 transition-colors"
              >
                Read all client reviews
              </Link>
            </div>
          </div>
        </section>

        {/* 6. PRICING / THERAPY COSTS */}
        <section
          className="py-20 md:py-28"
          style={{
            background:
              "linear-gradient(180deg, #FCE1D6 0%, #FFFFFF 14%, #FFFFFF 100%)",
          }}
        >
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
            <FadeUp>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
                PRICING
              </p>
              <h2 className="mt-2 font-serif text-[36px] sm:text-[46px] text-[#1E3536] uppercase">
                THERAPY COSTS
              </h2>
            </FadeUp>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
              {settings.pricingPlans.map((plan, idx) => (
                <FadeUp key={plan.name} delay={idx * 0.08}>
                  <div
                    className="p-8 sm:p-10 flex flex-col justify-between h-full"
                    style={{
                      background:
                        "linear-gradient(180deg, #EFE096 0%, #FAF5DC 75%, #FFFFFF 100%)",
                    }}
                  >
                    <div>
                      <h3 className="text-[15px] tracking-wider uppercase text-[#1E3536] font-normal">
                        {plan.name}
                      </h3>
                      <div className="mt-3 flex items-baseline gap-1.5 flex-wrap">
                        <span className="font-serif text-[40px] sm:text-[46px] leading-none text-[#1E3536]">
                          {plan.price}
                        </span>
                        <span className="text-[13px] text-[#526162]">
                          {plan.period}
                        </span>
                      </div>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#526162] bg-white/60 px-2.5 py-0.5 border border-[#1E3536]/10">
                        <span>≈ {plan.usdEquivalent}</span>
                        <span className="text-[#1E3536]/55">· Intl.</span>
                      </p>

                      <ul className="mt-7 space-y-3.5">
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-3 text-[13.5px] text-[#465152]"
                          >
                            <Image
                              src="/images/pricing-card-di8uuvzi.svg"
                              alt=""
                              width={14}
                              height={14}
                              className="w-3.5 h-3.5 shrink-0"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href="/book-an-appointment"
                      className="mt-10 block w-full bg-[#F17C53] hover:bg-[#df6840] text-white text-center text-[14px] font-medium py-3.5 transition-colors"
                    >
                      Book now
                    </Link>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* 7. BOOK AN APPOINTMENT / CONTACT SECTION */}
        <section
          className="py-20 md:py-28"
          style={{
            background:
              "linear-gradient(90deg, #F8C6B3 0%, #FAD9CC 45%, #FFFFFF 100%)",
          }}
        >
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
            <FadeUp>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#F17C53] font-medium">
                BOOK AN APPOINTMENT
              </p>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[46px] leading-[1.1] text-[#1E3536] uppercase max-w-2xl">
                SCHEDULE YOUR FIRST
                <br />
                STEP TOWARD HEALING
              </h2>
            </FadeUp>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Coral-framed White Form */}
              <FadeUp delay={0.08} className="lg:col-span-6">
                <div
                  className="p-6 sm:p-8"
                  style={{
                    background:
                      "linear-gradient(180deg, #F17C53 0%, #F7A98D 65%, #FFFFFF 100%)",
                  }}
                >
                  <AppointmentForm mode="contact" />
                </div>
              </FadeUp>

              {/* Right: Hours, Contact, Address, Dark Teal FAQ Box */}
              <FadeUp
                delay={0.15}
                className="lg:col-span-6 flex flex-col justify-between gap-10"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-serif text-[18px] text-[#1E3536] uppercase tracking-wide">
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
                    <h3 className="font-serif text-[18px] text-[#1E3536] uppercase tracking-wide">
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
                    <h3 className="font-serif text-[18px] text-[#1E3536] uppercase tracking-wide">
                      LOCATION:
                    </h3>
                    <p className="mt-3 text-[13.5px] text-[#526162] whitespace-pre-line leading-relaxed">
                      {settings.locationText}
                    </p>
                  </div>
                </div>

                {/* Dark Teal FAQ Banner */}
                <Link
                  href="/contact#faqs"
                  className="bg-[#1E3838] hover:bg-[#162b2b] text-white p-10 sm:p-12 text-center transition-colors block"
                >
                  <p className="text-[16px] sm:text-[18px] leading-relaxed tracking-wide uppercase">
                    STILL HAVE QUESTIONS? TAKE
                    <br />A LOOK THROUGH OUR{" "}
                    <span className="underline underline-offset-4">FAQS</span>.
                  </p>
                </Link>
              </FadeUp>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
