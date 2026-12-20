"use client";

import React, { memo, useState } from "react";
import { BOND_PILLARS } from "@/lib/content";
import { AsteriskIcon, PlaceholderArtwork } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";

function BondCirclesSectionInner() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activePillar = BOND_PILLARS[activeIdx];

  return (
    <section
      data-orange-section="true"
      className="relative border-b border-[#f3f0ea]/15 bg-[#0f7a55] px-[var(--padding-x)] py-14 text-[#f3f0ea] md:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Top Asymmetric Header */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#f3f0ea]/15 pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-1.5">
              <AsteriskIcon className="spin-asterisk size-5 text-[#ff9ec4] md:size-6" />
              <p className="h3-type text-[#f3f0ea]">INSIDE AGATS</p>
            </div>
            <h2 className="h1-type max-w-[680px] leading-[0.92]! text-[#f3f0ea]">
              THINKERS, MAKERS &amp;{" "}
              <span className="text-[#ff9ec4]">MOTION CRAFTSPEOPLE.</span>
            </h2>
          </div>

          <TransitionLink
            href="/about/"
            data-cursor="GO"
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#ff9ec4] px-7 py-3.5 font-headline text-xl tracking-wider text-[#1d2b25] uppercase transition-colors duration-200 hover:bg-[#f3f0ea]"
          >
            <span>MEET THE STUDIO</span>
            <span className="relative inline-flex size-4 overflow-hidden" aria-hidden="true">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-4 group-hover:-translate-y-4"
              >
                <path
                  d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                className="absolute inset-0 size-4 -translate-x-4 translate-y-4 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
              >
                <path
                  d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </TransitionLink>
        </div>

        {/* Interactive 12-Column Studio Ethos Showcase */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Interactive Pillars List */}
          <div className="flex flex-col lg:col-span-5">
            {BOND_PILLARS.map((pillar, idx) => {
              const active = idx === activeIdx;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={pillar.id}
                  className="border-b border-[#f3f0ea]/15 py-5 first:border-t"
                >
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => setActiveIdx(idx)}
                    // mousemove, not mouseenter: scrolling past a still cursor must not resize the list
                    onMouseMove={() => setActiveIdx(idx)}
                    data-cursor="VIEW"
                    className="group flex w-full items-baseline justify-between gap-4 text-left focus:outline-none"
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={`font-headline text-xl tracking-wider tabular-nums transition-colors duration-300 md:text-2xl ${
                          active ? "text-[#ff9ec4]" : "text-[#f3f0ea]/40"
                        }`}
                      >
                        {num}
                      </span>
                      <span
                        className={`font-headline text-3xl leading-none uppercase transition-colors duration-300 md:text-4xl ${
                          active
                            ? "text-[#ff9ec4]"
                            : "text-[#f3f0ea]/75 group-hover:text-[#f3f0ea]"
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`size-2 shrink-0 rounded-full transition-colors duration-300 ${
                        active ? "bg-[#ff9ec4]" : "bg-[#f3f0ea]/20"
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      active
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-3 pl-9 text-[15px] leading-relaxed text-[#f3f0ea]/80 md:pl-10">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Arch-Topped Editorial Photo Stage */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-t-[100px] rounded-b-[24px] border border-[#f3f0ea]/15 bg-[#0f7a55] sm:rounded-t-[150px] md:rounded-t-[180px] md:rounded-b-[28px]">
              {BOND_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  style={{
                    opacity: idx === activeIdx ? 1 : 0,
                    zIndex: idx === activeIdx ? 10 : 0,
                  }}
                  className="absolute inset-0 size-full transition-opacity duration-500 ease-out"
                >
                  <PlaceholderArtwork
                    photo={pillar.photo}
                    palette={pillar.palette}
                    variant="culture"
                    bottomOverlay
                  />
                </div>
              ))}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#1d2b25]/55 via-[#1d2b25]/15 to-transparent" />

              <div className="pointer-events-none absolute bottom-5 left-5 z-20 inline-flex items-center gap-2 rounded-full bg-[#1d2b25]/88 px-4 py-1.5 text-xs font-medium tracking-wider text-[#f3f0ea] uppercase backdrop-blur-xs">
                <span className="size-1.5 rounded-full bg-[#ff9ec4]" />
                <span>
                  {activePillar.caption} · {activePillar.title}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const BondCirclesSection = memo(BondCirclesSectionInner);
