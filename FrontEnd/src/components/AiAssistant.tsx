"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function AiAssistant() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Interactive Assistant Panel (on click) */}
      {open && (
        <div
          role="dialog"
          aria-label="Water Vision AI Assistant"
          className="w-[calc(100vw-2rem)] max-w-80 rounded-xl border border-slate-200 bg-white p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="relative h-9 w-9 overflow-hidden rounded-full border border-slate-200 bg-white">
                <Image
                  src="/ai-assistant.png"
                  alt="Water Vision AI Assistant"
                  fill
                  sizes="36px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Water Vision Assistant
                </p>
                <p className="text-xs text-sky-600">Online</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <svg
                className="h-4 w-4"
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
            </button>
          </div>

          <p className="mt-3 text-sm text-slate-600">
            Hey! May I help you learn about our satellite leak detection
            technology for the MENA region?
          </p>

          <div className="mt-3 flex flex-col gap-2">
            <Link
              href="/technology"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
            >
              How satellite leak detection works
            </Link>
            <Link
              href="/case-studies"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
            >
              Explore MENA case studies
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-sky-600 px-3 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-sky-700"
            >
              Contact our team
            </Link>
          </div>
        </div>
      )}

      {/* Floating Assistant Trigger with Hover Bubble */}
      <div className="group relative flex items-center">
        {!open && (
          <div
            role="tooltip"
            className="pointer-events-none mr-3 translate-x-2 whitespace-nowrap rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
          >
            Hey May I help you
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Hey May I help you - Open AI Assistant"
          className="relative h-16 w-16 overflow-hidden rounded-full border border-slate-200 bg-white shadow-xl transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:h-20 sm:w-20"
        >
          <Image
            src="/ai-assistant.png"
            alt="Water Vision AI Assistant"
            fill
            sizes="80px"
            className="object-contain object-bottom pt-1"
          />
        </button>
      </div>
    </div>
  );
}
