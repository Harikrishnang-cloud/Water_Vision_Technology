"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Category =
  | "All"
  | "Municipal Networks"
  | "Transmission Mains"
  | "Coastal & Desalination";

interface CaseStudy {
  id: string;
  category: Exclude<Category, "All">;
  region: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  image: string;
}

const CATEGORIES: Category[] = [
  "All",
  "Municipal Networks",
  "Transmission Mains",
  "Coastal & Desalination",
];

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "municipal-mena",
    category: "Municipal Networks",
    region: "MENA Urban Corridor",
    title: "Non-Invasive Urban Distribution Screening",
    summary:
      "Wide-area satellite imagery analysis across active city distribution mains without excavation or service disruption.",
    challenge:
      "Dense paved streets and continuous traffic made traditional acoustic street-by-street surveys slow and costly.",
    solution:
      "Orbital multi-band imagery isolated subsurface fresh water signatures, giving local crews prioritized coordinates.",
    image: "/images/cap-mena.jpg",
  },
  {
    id: "desert-transmission",
    category: "Transmission Mains",
    region: "Arid Interior Network",
    title: "Long-Distance Desert Transmission Mains",
    summary:
      "Rapidly surveying remote freshwater aqueducts and transmission pipelines across arid terrain from space.",
    challenge:
      "Remote desert corridors spanning long distances are difficult to patrol regularly with ground teams.",
    solution:
      "San Diego based spectral analysis flagged localized moisture anomalies along buried transmission segments.",
    image: "/images/home-network.jpg",
  },
  {
    id: "coastal-desalination",
    category: "Coastal & Desalination",
    region: "Gulf & Oman Coastline",
    title: "Coastal Desalination Supply Corridors",
    summary:
      "Distinguishing treated fresh water leaks from high-salinity coastal groundwater and ambient humidity.",
    challenge:
      "High water tables near coastal zones often mask small distribution leaks during conventional inspections.",
    solution:
      "Targeted satellite signature filtering separated treated fresh water loss from natural coastal moisture.",
    image: "/images/home-mena.jpg",
  },
  {
    id: "subsurface-pinpointing",
    category: "Municipal Networks",
    region: "MENA Utility Operations",
    title: "Subsurface Leak Pinpointing & Verification",
    summary:
      "Comparing sequential satellite passes to verify subsurface drying after targeted field crew repairs.",
    challenge:
      "Utilities needed confirmation that repaired pipe joints were no longer losing treated water underground.",
    solution:
      "Follow-up orbital scans verified moisture dissipation around repaired zones without re-excavating.",
    image: "/images/cap-leak.jpg",
  },
  {
    id: "reservoir-perimeter",
    category: "Transmission Mains",
    region: "Regional Storage Assets",
    title: "Reservoir & Aqueduct Perimeter Monitoring",
    summary:
      "Continuous orbital visibility along freshwater storage perimeters and connecting feeder lines.",
    challenge:
      "Early-stage seepage near embankments and feeder connections can go unnoticed until significant loss occurs.",
    solution:
      "Periodic satellite monitoring highlighted emerging moisture zones for proactive maintenance planning.",
    image: "/slides/slide-4.jpg",
  },
  {
    id: "space-to-field",
    category: "Coastal & Desalination",
    region: "San Diego to MENA",
    title: "Space-to-Field Dispatch Workflow",
    summary:
      "Integrating orbital leak-detection outputs into regional utility GIS and field maintenance schedules.",
    challenge:
      "Field teams needed clear, georeferenced locations rather than raw satellite imagery.",
    solution:
      "Processed leak coordinates were delivered in ready-to-use map layers for immediate crew dispatch.",
    image: "/images/home-tech.jpg",
  },
];

export default function CaseStudiesPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const filteredStudies =
    selectedCategory === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-white text-slate-900">
      {/* Header */}
      <section className="bg-gradient-to-b from-sky-50/50 via-white to-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-sky-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700 ring-1 ring-sky-200/70">
              Case Studies
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Satellite Leak Detection{" "}
              <span className="bg-gradient-to-r from-sky-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                In Action
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore how Water Vision brings San Diego based satellite imagery
              analysis to the MENA region to identify fresh water leaks across
              municipal, transmission, and coastal networks.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Filter case studies by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-gradient-to-r from-sky-600 to-cyan-600 text-white shadow-sm shadow-sky-600/20"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredStudies.map((study) => (
              <article
                key={study.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-500/10"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-700 shadow-xs backdrop-blur-sm">
                    {study.category}
                  </span>
                  <span className="absolute bottom-3 left-4 text-xs font-medium text-white/90">
                    {study.region}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-sky-700">
                      {study.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {study.summary}
                    </p>

                    <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-xs leading-relaxed">
                      <div>
                        <span className="font-semibold uppercase tracking-wider text-slate-500">
                          Challenge:{" "}
                        </span>
                        <span className="text-slate-600">{study.challenge}</span>
                      </div>
                      <div>
                        <span className="font-semibold uppercase tracking-wider text-sky-700">
                          Approach:{" "}
                        </span>
                        <span className="text-slate-600">{study.solution}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700"
                    >
                      Request regional briefing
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-sky-200/80 bg-gradient-to-r from-sky-50 via-white to-cyan-50 p-8 shadow-sm sm:flex-row sm:items-center sm:p-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                Ready to Screen Your Network?
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Bring Satellite Leak Detection to Your Utility
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Connect with our teams in San Diego, Muscat, and Dubai to
                discuss a pilot or network-wide fresh water assessment.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-sky-600/20 transition-all hover:from-sky-700 hover:to-cyan-700 hover:shadow-md"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
