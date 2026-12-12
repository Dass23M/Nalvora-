"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/data/site";

interface NavbarProps {
  variant?: "white" | "transparent";
}

export function Navbar({ variant = "white" }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isTransparent = variant === "transparent";

  return (
    <header
      className={`w-full z-40 ${
        isTransparent
          ? "bg-transparent relative"
          : "bg-white/95 backdrop-blur-sm sticky top-0 border-b border-black/5"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="shrink-0 flex items-center focus:outline-none"
          aria-label="NalVora Home"
        >
          <Image
            src="/images/nalvora-header-horizontal.png"
            alt="NalVora — A New Beginning For Change"
            width={755}
            height={220}
            quality={95}
            priority
            className="h-12 sm:h-14 w-auto object-contain brightness-[0.8] contrast-[1.24] saturate-[1.18] drop-shadow-[0_1px_1px_rgba(30,53,54,0.12)] transition-transform duration-200 hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {siteConfig.navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[14px] font-normal transition-colors duration-200 ${
                  isActive
                    ? "text-[#F17C53] font-medium"
                    : "text-[#1E3536] hover:text-[#F17C53]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/book-an-appointment"
            className="inline-flex items-center gap-2.5 text-[14px] text-[#1E3536] hover:text-[#F17C53] transition-colors group"
          >
            <Image
              src="/images/nav-button-icon.svg"
              alt=""
              width={20}
              height={20}
              className="w-5 h-5 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="underline underline-offset-4 decoration-[#1E3536]/50 group-hover:decoration-[#F17C53]">
              Book an appointment
            </span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 text-[#1E3536] hover:text-[#F17C53] transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="lg:hidden bg-white border-t border-black/10 shadow-lg absolute inset-x-0 top-20 z-50"
          >
            <nav
              aria-label="Mobile Navigation"
              className="px-6 py-6 flex flex-col gap-4"
            >
              {siteConfig.navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-base py-1.5 transition-colors ${
                      isActive
                        ? "text-[#F17C53] font-medium"
                        : "text-[#1E3536] hover:text-[#F17C53]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3 border-t border-black/10 flex flex-col gap-3">
                <Link
                  href="/team"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-[#526162] hover:text-[#F17C53]"
                >
                  Our Team
                </Link>
                <Link
                  href="/blog"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-[#526162] hover:text-[#F17C53]"
                >
                  Blog
                </Link>
                <Link
                  href="/review"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-[#526162] hover:text-[#F17C53]"
                >
                  Reviews
                </Link>
                <Link
                  href="/book-an-appointment"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-[#F17C53] text-white py-3 px-5 text-sm font-medium hover:bg-[#e06940] transition-colors"
                >
                  <Image
                    src="/images/nav-button-icon-2.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="w-4 h-4 brightness-0 invert"
                  />
                  Book an appointment
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
