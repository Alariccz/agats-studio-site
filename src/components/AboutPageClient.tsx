"use client";

import React, { useRef } from "react";
import { SITE_BRAND, type ProjectItem } from "@/lib/content";
import { HERO_CHAR_COLORS } from "@/lib/motion";
import { AsteriskIcon } from "@/components/Icons";
import { SiteImage } from "@/components/SiteImage";
import { useNearViewport } from "./useNearViewport";
import { SplitHeading } from "@/components/SplitHeading";
import { HeroMontageVideo } from "@/components/HeroMontageVideo";
import { ClientsSection } from "@/components/ClientsSection";
import { TransitionLink } from "@/components/PageTransition";
import { PricingSection } from "@/components/PricingSection";
import { ServiceDetailsSection } from "@/components/ServiceDetailsSection";

const HERO_LINES = ["INSIDE", "AGATS."];

const PROCESS_STEPS = [
  { num: "01", title: "DISCOVERY & STRATEGY", tag: "WEEK 01" },
  { num: "02", title: "DIRECTION & CRAFT", tag: "WEEKS 02–04" },
  { num: "03", title: "BUILD, MOTION & LAUNCH", tag: "SHIP LIVE" },
] as const;

// Unsplash photo ids.
const CULTURE_CARDS = [
  { photo: "photo-1791691322791-db2dbcbee8d1", label: "AGATS NOTES", sub: "Morning standup" },
  { photo: "photo-1542124061437-b227f39e39a9", label: "CRAFT ROOM", sub: "Motion sprints" },
  { photo: "photo-1785508279029-561060595880", label: "DESIGN CRIT", sub: "Workshop table" },
  { photo: "photo-1725875583170-1ece2d2f9a5a", label: "LAUNCH DAY", sub: "Shipping live" },
  { photo: "photo-1581544291234-31340be4b1b8", label: "TYPE LAB", sub: "Grid studies" },
  { photo: "photo-1730890754711-25ccad324305", label: "STORYBOARD", sub: "Frame timing" },
  { photo: "photo-1581079288371-ea1d68ec6105", label: "BRAND DESK", sub: "Color systems" },
  { photo: "photo-1676276383599-478e31770aac", label: "STRATEGY WALL", sub: "Audience map" },
  { photo: "photo-1775477036892-e1e8b50c0e66", label: "PROTOTYPE", sub: "Interaction QA" },
  { photo: "photo-1786727018291-e10bcc609c5e", label: "AGATS HOUSE", sub: "Team retro" },
];

const CULTURE_MARQUEE = [...CULTURE_CARDS, ...CULTURE_CARDS];

export function AboutPageClient({ projects }: { projects: ProjectItem[] }) {
  const cultureRef = useRef<HTMLDivElement | null>(null);
  const nearCulture = useNearViewport(cultureRef);

  return (
    <>
      {/* SECTION 0: Editorial About Hero on Warm Cream #F3F0EA */}
      <section className="relative bg-[#f3f0ea] px-[var(--padding-x)] pt-[108px] pb-14 text-[#1d2b25] md:pt-[150px] md:pb-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#1d2b25]/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <SplitHeading
                lines={HERO_LINES}
                variant="hero"
                className="display-type text-[clamp(3.6rem,16vw,6.25rem)]! text-[#1d2b25] md:text-[120px]! xl:text-[170px]!"
                fromColor={HERO_CHAR_COLORS.from}
                toColor={HERO_CHAR_COLORS.to}
              />
              <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-[#0f7a55] uppercase md:text-sm">
                {SITE_BRAND.phonetic}
              </p>
            </div>

            <div className="max-w-[440px] space-y-3 lg:text-right">
              <p className="text-[15px] leading-relaxed text-[#1d2b25]/85 md:text-base">
                Designers, strategists, motion engineers, curious book hoarders,
                coffee enthusiasts, and creative problem-solvers—all united
                around building digital work people actually feel.
              </p>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/60 uppercase">
                YOGYAKARTA, ID · MULTIDISCIPLINARY · GLOBAL REACH
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <HeroMontageVideo className="aspect-[16/10] rounded-t-[90px] rounded-b-[24px] sm:rounded-t-[140px] md:rounded-b-[28px]" />
            </div>

            <aside className="flex flex-col justify-between rounded-[28px] border border-[#1d2b25]/15 bg-[#f3f0ea] p-6 md:p-8 lg:col-span-4">
              <div>
                <div className="flex items-center gap-2 text-[#0f7a55]">
                  <AsteriskIcon className="spin-asterisk size-4 md:size-5" />
                  <span className="h3-type">THE NAME AGATS</span>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-[#1d2b25]/85 md:text-base">
                  {SITE_BRAND.definitionPrefix}
                  <strong className="font-semibold text-[#1d2b25]">
                    {SITE_BRAND.definitionWord}
                  </strong>
                  {SITE_BRAND.definitionMiddle}
                  <span className="font-semibold text-[#0f7a55]">
                    {SITE_BRAND.definitionAccent}
                  </span>
                  {SITE_BRAND.definitionSuffix}
                </p>
              </div>

              <div className="mt-8 border-t border-[#1d2b25]/15 pt-5">
                <TransitionLink
                  href="/work/"
                  data-cursor="WORK"
                  className="inline-flex items-center gap-2 font-headline text-xl tracking-wider text-[#0f7a55] uppercase underline underline-offset-4 transition-colors hover:text-[#1d2b25]"
                >
                  <span>EXPLORE OUR WORK ↗</span>
                </TransitionLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 1: Services in detail */}
      <ServiceDetailsSection projects={projects} />

      {/* SECTION 2: Studio Process on Emerald #0F7A55 */}
      <section
        data-orange-section="true"
        className="relative flex min-h-[485px] items-center border-b border-[#f3f0ea]/15 bg-[#0f7a55] py-14 text-[#f3f0ea] md:min-h-[540px] md:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-[var(--padding-x)]">
          <div className="mb-10 flex items-center gap-1.5 text-[#f3f0ea]">
            <AsteriskIcon className="spin-asterisk size-5 text-[#ff9ec4] md:size-6" />
            <p className="h3-type">HOW WE WORK</p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 md:col-span-7">
              <div>
                <h2 className="h2-type max-w-[520px] text-[#f3f0ea]">
                  CLEAR PROCESS, SHARP CRAFT, ZERO FLUFF.
                </h2>
                <p className="mt-4 max-w-[500px] text-[15px] leading-relaxed text-[#f3f0ea]/90 md:text-base">
                  From first discovery call to launch day, we work directly with
                  founders and teams—fast, transparent, and obsessed with
                  every detail.
                </p>
              </div>

              <ul className="border-t border-[#f3f0ea]/20">
                {PROCESS_STEPS.map((step) => (
                  <li key={step.num} className="border-b border-[#f3f0ea]/20">
                    <TransitionLink
                      href="/contact/"
                      data-cursor="START"
                      className="group flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-headline text-xl text-[#ff9ec4] tabular-nums">
                          {step.num}
                        </span>
                        <span className="font-headline text-2xl tracking-wide text-[#f3f0ea] uppercase transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-[#ff9ec4] md:text-3xl">
                          {step.title}
                        </span>
                      </span>
                      <span className="rounded-full border border-[#f3f0ea]/30 px-3 py-1 text-[11px] font-medium tracking-wider text-[#f3f0ea]/80 uppercase group-hover:border-[#ff9ec4] group-hover:text-[#ff9ec4]">
                        {step.tag}
                      </span>
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex md:col-span-5 md:justify-end">
              <TransitionLink
                href="/contact/"
                data-cursor="TALK"
                className="group flex h-full min-h-[290px] w-full flex-col justify-between rounded-[28px] bg-[#ff9ec4] p-6 text-[#1d2b25] transition-transform duration-300 hover:-translate-y-1 md:max-w-[380px] md:p-8"
              >
                <div className="flex items-center justify-between">
                  <AsteriskIcon className="size-10 text-[#1d2b25] transition-transform duration-500 group-hover:rotate-90" />
                  <span className="font-headline text-xl tracking-wider text-[#1d2b25]/60">
                    24H
                  </span>
                </div>

                <div className="mt-8 space-y-2">
                  <h3 className="font-headline text-[26px] uppercase">
                    START A PROJECT
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#1d2b25]/90">
                    Have a launch, rebrand, or custom web build in mind? Share a
                    short brief and we&apos;ll reply with a clear scope,
                    timeline, and estimate within 24 hours.
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 font-headline text-[19px] tracking-wider uppercase underline underline-offset-4">
                  TELL US YOUR BRIEF →
                </span>
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Client Voices (Testimonials only on /about) */}
      <ClientsSection showTestimonials testimonialsOnly />

      {/* SECTION 4: Life at Agats Culture Strip on Emerald #0F7A55 */}
      <section
        data-orange-section="true"
        className="relative flex min-h-[765px] flex-col justify-between overflow-hidden bg-[#0f7a55] py-10 text-[#f3f0ea] md:min-h-[820px] md:py-14"
      >
        <div className="py-4">
          <div className="mb-8 flex items-center gap-1.5 px-[var(--padding-x)]">
            <AsteriskIcon className="spin-asterisk size-5 text-[#ff9ec4] md:size-6" />
            <p className="h3-type">LIFE AT AGATS</p>
          </div>

          <div ref={cultureRef} className="marquee-wrapper w-full overflow-hidden py-3">
            <div className="marquee-track flex items-start gap-5 px-[var(--padding-x)]">
              {CULTURE_MARQUEE.map((card, idx) => (
                <figure
                  key={`${card.photo}-${idx}`}
                  aria-hidden={idx >= CULTURE_CARDS.length}
                  className="relative mb-9 w-[220px] shrink-0 transition-transform duration-300 hover:-translate-y-2 sm:w-[270px] md:w-[320px]"
                >
                  {/* Lazy pictures would slide in empty, so load them all once the strip is near. */}
                  <SiteImage
                    photo={`https://images.unsplash.com/${card.photo}?fit=crop&w=640&h=${idx % 2 === 1 ? 736 : 576}`}
                    sizes="(min-width: 768px) 320px, (min-width: 640px) 270px, 220px"
                    alt=""
                    width={640}
                    height={idx % 2 === 1 ? 736 : 576}
                    loading={nearCulture ? "eager" : "lazy"}
                    className={`h-auto w-full bg-[#f3f0ea]/20 ${
                      idx % 2 === 1 ? "rounded-t-[120px] rounded-b-[24px]" : "rounded-[24px]"
                    }`}
                  />
                  <figcaption className="absolute -bottom-6 left-3 -rotate-2 rounded-[4px] bg-[#f7f2e8] px-3 pt-2 pb-1.5 text-[#1d2b25] shadow-[0_5px_9px_rgba(13,26,20,0.32)] md:-bottom-7 md:left-[18px]">
                    <span className="block font-headline text-[22px] leading-[0.95] md:text-[27px]">
                      {card.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-tight font-bold md:text-xs">
                      {card.sub}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#f3f0ea]/20 px-[var(--padding-x)] pt-8 md:flex-row md:items-end">
            <div className="w-full max-w-[520px]">
              <h2 className="h1-type leading-[0.9]! text-[#f3f0ea]">
                AGILE, CREATIVE,
                <br />
                SLIGHTLY UNHINGED.
              </h2>
            </div>
            <TransitionLink
              href="/contact/"
              data-cursor="TALK"
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#ff9ec4] px-7 py-3.5 font-headline text-xl tracking-wider text-[#1d2b25] uppercase transition-colors duration-200 hover:bg-[#f3f0ea]"
            >
              <span>START A CONVERSATION</span>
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
        </div>
      </section>

      {/* SECTION 5: Pricing on Cream #F3F0EA */}
      <PricingSection />
    </>
  );
}
