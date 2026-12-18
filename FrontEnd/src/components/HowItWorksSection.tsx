"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const WORKFLOW_STEPS = [
  {
    step: "01",
    tag: "San Diego Technology",
    title: "Orbital Imagery Capture",
    caption: "Space-to-Ground Satellite Pass",
    detail:
      "Satellite passes capture multi-band imagery across entire municipal and regional water corridors.",
    image: "/images/home-tech.jpg",
  },
  {
    step: "02",
    tag: "Spectral Processing",
    title: "Spectral Leak Analysis",
    caption: "Subsurface Fresh Water Signature",
    detail:
      "San Diego based algorithms isolate subsurface moisture signatures unique to treated fresh water.",
    image: "/images/cap-leak.jpg",
  },
  {
    step: "03",
    tag: "MENA Field Operations",
    title: "Targeted Field Dispatch",
    caption: "Prioritized Coordinates for Crews",
    detail:
      "Utilities receive prioritized coordinates so crews inspect and repair leaks faster.",
    image: "/images/home-mena.jpg",
  },
] as const;

export default function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = WORKFLOW_STEPS[activeIndex];

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Interactive Visual Card */}
          <div className="lg:col-span-6">
            <div className="group relative h-full min-h-[380px] overflow-hidden border border-slate-200 bg-slate-900 shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-sky-500/15 sm:min-h-[460px]">
              {WORKFLOW_STEPS.map((item, idx) => (
                <Image
                  key={item.step}
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                    idx === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-slate-950/20" />

              {/* Top Step Pill */}
              <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-lg border border-white/25 bg-slate-950/55 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                <span>STEP {activeStep.step} OF 03</span>
              </div>

              {/* Bottom Glass Info Bar */}
              <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between rounded-2xl border border-white/25 bg-white/92 px-5 py-4 shadow-lg backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-600">
                    {activeStep.tag}
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-slate-900">
                    {activeStep.caption}
                  </p>
                </div>
                <Link
                  href="/technology"
                  aria-label="Explore Technology"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white shadow-sm transition-transform duration-300 group-hover:translate-x-1"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Interactive Steps */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div>
              <span className="inline-flex items-center rounded-lg bg-cyan-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700 ring-1 ring-cyan-200/70">
                How It Works
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Pinpointing Leaks Without Disrupting{" "}
                <span className="bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent">
                  Your Network
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Water Vision brings San Diego based satellite analysis to the
                MENA region, turning orbital imagery into clear, actionable
                fresh water leak locations.
              </p>
            </div>

            <div className="mt-7 space-y-3.5">
              {WORKFLOW_STEPS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex w-full items-start gap-4 overflow-hidden rounded-lg border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? "border-sky-300 bg-gradient-to-r from-sky-50/90 to-cyan-50/50 shadow-md shadow-sky-500/10"
                        : "border-slate-200/90 bg-white hover:border-sky-200 hover:bg-slate-50/70"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-sky-500 to-cyan-500 transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                      }`}
                    />
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xs font-bold tracking-wider transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-br from-sky-600 to-cyan-500 text-white shadow-sm scale-105"
                          : "bg-slate-100 text-slate-600 group-hover:bg-sky-100 group-hover:text-sky-700"
                      }`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <h3
                        className={`text-sm font-semibold transition-colors ${
                          isActive ? "text-sky-900" : "text-slate-900"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/technology"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-sky-600/20 transition-all hover:from-sky-700 hover:to-cyan-700 hover:shadow-md"
              >
                Explore Technology
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
