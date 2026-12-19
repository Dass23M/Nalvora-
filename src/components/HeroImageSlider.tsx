"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface HeroSlide {
  src: string;
  alt: string;
  position: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/nalvora-hero-counseling.jpg",
    alt: "Calm woman sitting on a green sofa ready for online counseling at Nalvora",
    position: "object-[48%_20%]",
  },
  {
    src: "/images/home-image.jpg",
    alt: "Thoughtful woman in a warm therapy room",
    position: "object-top",
  },
  {
    src: "/images/about-image.jpg",
    alt: "Serene and welcoming counseling space at Nalvora",
    position: "object-center",
  },
  {
    src: "/images/review-image.jpg",
    alt: "Supportive mental health care session",
    position: "object-center",
  },
  {
    src: "/images/home-image-2.jpg",
    alt: "Compassionate counselor listening during a therapy session",
    position: "object-center",
  },
];

interface HeroImageSliderProps {
  sizes: string;
  showScrim?: boolean;
}

export function HeroImageSlider({
  sizes,
  showScrim = false,
}: HeroImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-[1]" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              quality={95}
              sizes={sizes}
              className={`object-cover ${slide.position} transition-transform duration-[5000ms] ease-out ${
                isActive ? "scale-[1.03]" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      {showScrim && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-[#223E3F]/55 via-[#223E3F]/15 to-transparent z-[2]"
        />
      )}

      {/* Subtle Slider Indicator Dots */}
      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[3] flex items-center gap-2"
        role="tablist"
        aria-label="Hero image slides"
      >
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`Show slide ${idx + 1}`}
            onClick={() => setActiveIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
              idx === activeIndex
                ? "w-6 bg-[#F2DF8D]"
                : "w-1.5 bg-white/55 hover:bg-white/85"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
