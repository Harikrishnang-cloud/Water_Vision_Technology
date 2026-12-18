"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Technology", href: "/technology" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = pathname === "/";
  const useLightText = isHome && !scrolled;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-50 w-full transition-all duration-1000 ease-in-out ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="grid h-24 w-full grid-cols-[1fr_auto] items-center px-6 sm:px-10 md:grid-cols-[1fr_auto_1fr] lg:px-12">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group justify-self-start flex items-center gap-3.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <Image
            src="/logo.png"
            alt="Water Vision Technology logo"
            width={56}
            height={66}
            priority
            className="h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-105 sm:h-16"
          />
          <div className="flex flex-col leading-tight">
            <span
              className={`text-xl font-bold tracking-tight transition-colors duration-1000 ease-in-out sm:text-2xl ${
                useLightText ? "text-white" : "text-slate-900"
              }`}
            >
              Water Vision
            </span>
            <span
              className={`text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-1000 ease-in-out sm:text-[13px] ${
                useLightText ? "text-sky-300" : "text-sky-600"
              }`}
            >
              Technology
            </span>
          </div>
        </Link>

        {/* Centered Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center justify-center gap-8"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`group relative py-2 text-sm font-medium transition-colors duration-1000 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                  useLightText
                    ? active
                      ? "text-sky-300"
                      : "text-white/90 hover:text-white"
                    : active
                      ? "text-sky-700"
                      : "text-slate-700 hover:text-slate-900"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-0.5 w-full origin-left transition-transform duration-300 ease-out ${
                    useLightText ? "bg-sky-400" : "bg-sky-600"
                  } ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle (right column) */}
        <div className="justify-self-end md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`inline-flex items-center justify-center rounded-lg p-2 transition-colors duration-1000 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              useLightText
                ? "text-white hover:bg-white/10"
                : "text-slate-700 hover:bg-slate-100/70 hover:text-slate-900"
            }`}
          >
            {mobileMenuOpen ? (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className={`border-t px-4 py-3 backdrop-blur-md md:hidden ${
            useLightText
              ? "border-white/15 bg-slate-950/85"
              : "border-slate-200/70 bg-white/95"
          }`}
        >
          <div className="flex flex-col items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2.5 text-sm font-medium transition-colors ${
                    useLightText
                      ? active
                        ? "text-sky-300"
                        : "text-white/90 hover:text-white"
                      : active
                        ? "text-sky-700"
                        : "text-slate-700 hover:text-slate-900"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-1 left-0 h-0.5 w-full origin-left transition-transform duration-300 ease-out ${
                      useLightText ? "bg-sky-400" : "bg-sky-600"
                    } ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                  />
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
