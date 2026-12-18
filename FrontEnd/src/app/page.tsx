import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import HowItWorksSection from "@/components/HowItWorksSection";

const CAPABILITIES = [
  {
    badge: "ORBITAL | SATELLITE SENSING",
    title: "Satellite Imagery from Space",
    description:
      "Analyze wide-area orbital imagery without digging or interrupting active municipal water distribution.",
    highlights: [
      "Non-Invasive Wide-Area Screening",
      "Multi-Band Orbital Data Capture",
    ],
    ctaLabel: "Explore Technology",
    ctaHref: "/technology",
    image: "/images/cap-satellite.jpg",
  },
  {
    badge: "DETECTION | FRESH WATER",
    title: "Fresh Water Leak Identification",
    description:
      "San Diego based technology engineered to pinpoint subsurface fresh water leaks across urban and transmission lines.",
    highlights: [
      "Subsurface Moisture Signatures",
      "Targeted Field Crew Coordinates",
    ],
    ctaLabel: "How It Works",
    ctaHref: "/technology",
    image: "/images/cap-leak.jpg",
  },
  {
    badge: "REGIONAL | MENA COVERAGE",
    title: "Built for the MENA Region",
    description:
      "Supporting water utilities in Muscat, Dubai, and across the MENA region to protect vital freshwater supplies.",
    highlights: [
      "Municipal & Desalination Networks",
      "Muscat & Dubai Regional Support",
    ],
    ctaLabel: "View Case Studies",
    ctaHref: "/case-studies",
    image: "/images/cap-mena.jpg",
  },
  {
    badge: "CONSERVATION | RESOURCE CARE",
    title: "Water Loss Reduction",
    description:
      "Help utilities reduce non-revenue water loss and conserve scarce fresh water across arid regions.",
    highlights: [
      "Continuous Orbital Monitoring",
      "Faster Repair Prioritization",
    ],
    ctaLabel: "Contact Our Team",
    ctaHref: "/contact",
    image: "/images/cap-conservation.jpg",
  },
];

const FEATURED_APPLICATIONS = [
  {
    tag: "MENA Utilities",
    title: "Coastal & Municipal Networks",
    description:
      "Non-invasive satellite screening across dense urban pipelines and desalination distribution zones.",
    image: "/images/home-mena.jpg",
    href: "/case-studies",
  },
  {
    tag: "Transmission Mains",
    title: "Long-Distance Aqueducts",
    description:
      "Rapidly survey hundreds of kilometers of desert transmission mains from space in a single pass.",
    image: "/images/home-network.jpg",
    href: "/case-studies",
  },
  {
    tag: "Resource Protection",
    title: "Watershed & Reservoir Care",
    description:
      "Safeguard scarce fresh water reserves across arid regions with continuous orbital visibility.",
    image: "/slides/slide-4.jpg",
    href: "/technology",
  },
];

const OFFICES = [
  {
    label: "Headquarters",
    location: "San Diego, CA 92101",
    detail: "+1 858-771-4909",
  },
  {
    label: "Muscat, Oman",
    location: "Madinat Al Sultan Qaboos",
    detail: "Building 1384, Block 223, Plot 386",
  },
  {
    label: "Dubai, UAE",
    location: "Al Warqa 3, Dubai, U.A.E.",
    detail: "+971 50-755-5541",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white text-slate-900">
      {/* 1. Full-bleed Hero Slider */}
      <HeroSlider />

      {/* 2. Core Capabilities Strip */}
      <section className="relative bg-gradient-to-b from-white via-sky-50/40 to-white py-14 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center rounded-lg bg-sky-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700 ring-1 ring-sky-200/70">
            Why Water Vision
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Fresh Water Intelligence{" "}
            <span className="bg-gradient-to-r from-sky-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              From Orbit
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            San Diego based satellite imagery analysis identifying fresh water
            leaks across the MENA region without disrupting active networks.
          </p>
        </div>

        <div className="mt-10 grid w-full grid-cols-1 gap-5 px-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 sm:px-10 lg:grid-cols-4 lg:px-16">
            {CAPABILITIES.map((item) => (
              <Link
                key={item.title}
                href={item.ctaHref}
                className="group relative block h-[380px] overflow-hidden border border-slate-200 bg-slate-900 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-sky-500/15 sm:h-[440px] lg:h-[460px]"
              >
                {/* Full-bleed background image (initially only this is visible on desktop) */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Gradient backdrop: visible on mobile for touch readability, hover-reveal on desktop */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/25 opacity-100 transition-opacity duration-300 lg:opacity-0 lg:via-slate-950/65 lg:to-slate-950/35 lg:group-hover:opacity-100" />

                {/* Staggered line-by-line content reveal on desktop hover; visible on mobile */}
                <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
                  {/* Line 1: Top badge */}
                  <div className="translate-y-0 opacity-100 transition-all duration-300 delay-75 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    <span className="inline-block rounded-md bg-slate-900/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                      {item.badge}
                    </span>
                  </div>

                  {/* Lines 2-6: Bottom content */}
                  <div className="space-y-3 sm:space-y-4">
                    {/* Line 2: Title */}
                    <h3 className="translate-y-0 text-xl font-bold leading-tight text-white opacity-100 transition-all duration-300 delay-150 sm:text-2xl lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {item.title}
                    </h3>

                    {/* Line 3: Description */}
                    <p className="translate-y-0 text-sm leading-relaxed text-slate-200 opacity-100 transition-all duration-300 delay-200 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {item.description}
                    </p>

                    {/* Line 4: Divider + Highlight 1 */}
                    <div className="translate-y-0 border-t border-white/25 pt-3 opacity-100 transition-all duration-300 delay-300 sm:pt-3.5 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      <div className="flex items-center gap-2.5 text-sm text-white/95">
                        <svg
                          className="h-4 w-4 shrink-0 text-sky-300"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                        <span>{item.highlights[0]}</span>
                      </div>
                    </div>

                    {/* Line 5: Highlight 2 */}
                    <div className="translate-y-0 opacity-100 transition-all duration-300 delay-[375ms] lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      <div className="flex items-center gap-2.5 text-sm text-white/95">
                        <svg
                          className="h-4 w-4 shrink-0 text-sky-300"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                        <span>{item.highlights[1]}</span>
                      </div>
                    </div>

                    {/* Line 6: CTA link */}
                    <div className="translate-y-0 pt-1 opacity-100 transition-all duration-300 delay-[450ms] lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-sky-300">
                        {item.ctaLabel}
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
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* 3. Interactive Technology Spotlight */}
      <HowItWorksSection />

      {/* 4. MENA Applications & Case Studies Grid */}
      <section className="bg-gradient-to-b from-slate-50/80 via-white to-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-10 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center rounded-lg bg-sky-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700 ring-1 ring-sky-200/70">
                MENA Impact
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Built for Critical Water Infrastructure
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                Helping municipalities and water operators across the MENA
                region detect fresh water leaks early and safeguard vital
                infrastructure.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700"
            >
              View all case studies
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

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {FEATURED_APPLICATIONS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col overflow-hidden border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-500/10"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-700 backdrop-blur-sm">
                    {card.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-sky-700">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600">
                    Learn more
                    <svg
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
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
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Global Presence & CTA Banner */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-10 lg:px-12">
          <div className="relative overflow-hidden rounded-3xl border border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-6 shadow-sm sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700 shadow-xs ring-1 ring-sky-200/80">
                  Global Presence
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  From San Diego to the{" "}
                  <span className="bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                    MENA Region
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                  Connect with our teams in San Diego, Muscat, and Dubai to
                  learn how satellite imagery analysis can detect fresh water
                  leaks across your network.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-sky-600/20 transition-all hover:from-sky-700 hover:to-cyan-700 hover:shadow-md"
                  >
                    Get in Touch
                  </Link>
                  <a
                    href="mailto:info@watervisiontech.com"
                    className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700"
                  >
                    info@watervisiontech.com
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
                {OFFICES.map((office) => (
                  <div
                    key={office.label}
                    className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-xs transition-all duration-200 hover:border-sky-300 hover:shadow-md"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-sky-600">
                      {office.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {office.location}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {office.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
