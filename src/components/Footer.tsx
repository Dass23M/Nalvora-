import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, Video } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getSiteSettings } from "@/lib/services/settings.service";

export async function Footer() {
  const settings = await getSiteSettings();
  const highlights = [
    ...siteConfig.trustHighlights,
    ...siteConfig.trustHighlights,
  ];

  return (
    <footer className="w-full overflow-x-clip">
      {/* Dark Teal Counseling Trust & Values Strip */}
      <div className="bg-[#1E3838] py-6 w-full max-w-full overflow-hidden border-y border-white/10">
        <div className="flex w-max animate-marquee items-center gap-12 px-8">
          {highlights.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="shrink-0 flex items-center gap-12"
            >
              <span className="text-[12.5px] tracking-[0.18em] uppercase text-[#F2DF8D]/90 font-normal whitespace-nowrap">
                {item}
              </span>
              <span aria-hidden="true" className="text-[#F17C53] text-xs">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main White Footer */}
      <div className="bg-white pt-16 pb-10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 items-start">
            {/* Left Columns: Navigation Links */}
            <div className="md:col-span-4 grid grid-cols-2 gap-6">
              <ul className="space-y-3">
                {siteConfig.navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`text-[14px] transition-colors ${item.href === "/"
                          ? "text-[#F17C53]"
                          : "text-[#1E3536] hover:text-[#F17C53]"
                        }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <ul className="space-y-3">
                {siteConfig.footerSecondaryLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-[#1E3536] hover:text-[#F17C53] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Center Column: Brand Logo & Socials */}
            <div className="md:col-span-4 flex flex-col items-start md:items-center justify-center">
              <Link href="/" aria-label="NalVora">
                <Image
                  src="/images/nalvora-logo-transparent.png"
                  alt="NalVora — A New Beginning For Change"
                  width={712}
                  height={742}
                  quality={95}
                  className="h-28 sm:h-32 w-auto object-contain brightness-[0.8] contrast-[1.24] saturate-[1.18] drop-shadow-[0_1px_1px_rgba(30,53,54,0.12)]"
                />
              </Link>
              {settings.socials.length > 0 && (
                <div className="mt-5 flex items-center gap-6">
                  {settings.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={soc.name}
                      className="text-[12px] tracking-widest font-medium text-[#F17C53] hover:text-[#1E3536] transition-colors"
                    >
                      {soc.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Location, Phone, Email */}
            <div className="md:col-span-4 md:flex md:justify-end">
              <div className="space-y-3.5 text-[14px] text-[#1E3536]">
                <div className="flex items-start gap-3">
                  <Video
                    aria-hidden="true"
                    className="w-4 h-4 text-[#F17C53] shrink-0 mt-1"
                  />
                  <p className="whitespace-pre-line leading-relaxed text-[#526162]">
                    {settings.locationText}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone
                    aria-hidden="true"
                    className="w-4 h-4 text-[#F17C53] shrink-0"
                  />
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="text-[#526162] hover:text-[#F17C53] transition-colors"
                  >
                    {settings.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail
                    aria-hidden="true"
                    className="w-4 h-4 text-[#F17C53] shrink-0"
                  />
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-[#526162] hover:text-[#F17C53] transition-colors"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#526162]">
            <p>
              © 2026 {settings.brandName}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/legal-pages/privacy-policy"
                className="hover:text-[#F17C53] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/legal-pages/terms-and-conditions"
                className="hover:text-[#F17C53] transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
