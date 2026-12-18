"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Slide {
  id: number;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imagePosition: string;
  ctaLabel: string;
  ctaHref: string;
}

const SLIDE_DURATION_MS = 5500;

const SLIDES: Slide[] = [
  {
    id: 1,
    tabLabel: "Leak Detection by Satellite",
    eyebrow: "Water Vision Technology",
    title: "Leak Detection by Satellite",
    description:
      "Water Vision brings a San Diego based technology that identifies fresh water leaks to the MENA region by analyzing satellite images from space.",
    image: "/slides/slide-1.webp",
    imagePosition: "object-center",
    ctaLabel: "Explore Technology",
    ctaHref: "/technology",
  },
  {
    id: 2,
    tabLabel: "MENA Region Coverage",
    eyebrow: "MENA Region Coverage",
    title: "Pinpointing Fresh Water Leaks from Space",
    description:
      "Analyzing orbital satellite imagery to help utilities across the MENA region locate hidden fresh water loss faster.",
    image: "/slides/slide-2.jpg",
    imagePosition: "object-center",
    ctaLabel: "View Case Studies",
    ctaHref: "/case-studies",
  },
  {
    id: 3,
    tabLabel: "San Diego Innovation",
    eyebrow: "San Diego Innovation",
    title: "Satellite Imagery Analysis for Water Networks",
    description:
      "Bringing proven San Diego satellite leak-detection technology to safeguard fresh water resources across the MENA region.",
    image: "/slides/slide-3.jpg",
    imagePosition: "object-center",
    ctaLabel: "Contact Our Team",
    ctaHref: "/contact",
  },
  {
    id:4,
    tabLabel: "How it works?",
    eyebrow: "How it works?",
    title: "Satellite Imagery Analysis for Water Networks",
    description:
      "Bringing proven San Diego satellite leak-detection technology to safeguard fresh water resources across the MENA region.",
    image: "/slides/slide-4.jpg",
    imagePosition: "object-center",
    ctaLabel: "Contact Our Team",
    ctaHref: "/contact",
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || SLIDES.length <= 1) return;
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [paused, current]);

  const goToPrev = () => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goToNext = () => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section aria-label="Featured highlights" className="relative w-full">
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative h-screen min-h-[580px] w-full overflow-hidden bg-slate-950 sm:min-h-[640px]"
      >
        {SLIDES.map((slide, index) => {
          const isActive = index === current;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover ${slide.imagePosition}`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/35 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/45" />

              <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 pt-24 pb-32 sm:px-6 sm:pb-24 lg:px-8">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-sky-300 sm:text-sm">
                    {slide.eyebrow}
                  </p>
                  <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                    {slide.title}
                  </h1>
                  <p className="mt-4 text-base text-slate-200 sm:text-lg">
                    {slide.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                      href={slide.ctaHref}
                      className="rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-500"
                    >
                      {slide.ctaLabel}
                    </Link>
                    <Link
                      href="/about"
                      className="rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Previous / Next Controls */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:left-6 sm:flex sm:h-11 sm:w-11"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={goToNext}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:right-6 sm:flex sm:h-11 sm:w-11"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        {/* Bottom Progress Tab Bar */}
        <div
          className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-7xl px-5 pb-5 sm:px-10 sm:pb-8 lg:px-12"
          role="tablist"
          aria-label="Slide navigation"
        >
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-8">
            {SLIDES.map((slide, index) => {
              const isActive = index === current;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${index + 1}: ${slide.tabLabel}`}
                  onClick={() => setCurrent(index)}
                  className="group flex flex-col items-start text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  <span className="relative h-[2px] w-full overflow-hidden bg-white/25">
                    {isActive ? (
                      <span
                        key={`progress-${current}`}
                        aria-hidden="true"
                        style={{
                          animation: `slideProgress ${SLIDE_DURATION_MS}ms linear forwards`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                        className="absolute inset-0 origin-left bg-sky-400"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 origin-left scale-x-0 bg-white/70 transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    )}
                  </span>
                  <span
                    className={`mt-3 text-xs tracking-wide transition-colors duration-200 sm:text-sm ${
                      isActive
                        ? "font-medium text-white"
                        : "font-normal text-white/55 group-hover:text-white/90"
                    }`}
                  >
                    {slide.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
