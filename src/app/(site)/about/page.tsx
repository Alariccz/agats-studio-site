"use client";

import React from "react";
import { BOND_PILLARS, SITE_BRAND } from "@/lib/content";
import { HERO_CHAR_COLORS } from "@/lib/motion";
import { AsteriskIcon, PlaceholderArtwork } from "@/components/Icons";
import { SplitHeading } from "@/components/SplitHeading";
import { HeroMontageVideo } from "@/components/HeroMontageVideo";
import { ClientsSection } from "@/components/ClientsSection";
import { TransitionLink } from "@/components/PageTransition";
import { PricingSection } from "@/components/PricingSection";

const HERO_LINES = ["INSIDE", "AGATS."];

const OPEN_ROLES = [
  { num: "01", title: "MOTION DESIGNER", mode: "REMOTE / HYBRID" },
  { num: "02", title: "BRAND STRATEGIST", mode: "REMOTE / HYBRID" },
  { num: "03", title: "CREATIVE DEVELOPER", mode: "REMOTE / HYBRID" },
] as const;

const CULTURE_CARDS = [
  { id: "c1", photo: "photo-1582298538104-fe2e74c27f59", label: "AGATS NOTES", sub: "MORNING STANDUP", palette: ["#E6EFEA", "#C4DDD1", "#0F7A55"] },
  { id: "c2", photo: "photo-1574717024653-61fd2cf4d44d", label: "CRAFT ROOM", sub: "MOTION SPRINTS", palette: ["#FBE6EF", "#F5C6DA", "#FF9EC4"] },
  { id: "c3", photo: "photo-1574100004472-e536d3b6bacc", label: "DESIGN CRIT", sub: "WORKSHOP TABLE", palette: ["#E8EFEA", "#C7DCD0", "#1D2B25"] },
  { id: "c4", photo: "photo-1758520144658-c87be518b87e", label: "LAUNCH DAY", sub: "SHIPPING LIVE", palette: ["#F9E2EC", "#FF9EC4", "#0F7A55"] },
  { id: "c5", photo: "photo-1533226458520-6f71cffeaa6a", label: "TYPE LAB", sub: "GRID STUDIES", palette: ["#F3F0EA", "#D5E2DB", "#0F7A55"] },
  { id: "c6", photo: "photo-1561123760-0b8467594a63", label: "STORYBOARD", sub: "FRAME TIMING", palette: ["#F7E4EC", "#F2C4D8", "#1D2B25"] },
  { id: "c7", photo: "photo-1568808880686-d7f08f37ddfc", label: "BRAND DESK", sub: "COLOR SYSTEMS", palette: ["#E3EDE8", "#BDD9CB", "#FF9EC4"] },
  { id: "c8", photo: "photo-1641355527446-232d7f1f2c10", label: "STRATEGY WALL", sub: "AUDIENCE MAP", palette: ["#EAF0EC", "#C9DBD1", "#0F7A55"] },
  { id: "c9", photo: "photo-1790861878557-ceac982b7c4b", label: "PROTOTYPE", sub: "INTERACTION QA", palette: ["#FBE6EF", "#F4C2D7", "#0F7A55"] },
  { id: "c10", photo: "photo-1601118964938-228a89955311", label: "AGATS HOUSE", sub: "TEAM RETRO", palette: ["#E6EFEA", "#C4DDD1", "#FF9EC4"] },
];

const CULTURE_MARQUEE = [...CULTURE_CARDS, ...CULTURE_CARDS];

export default function AboutPage() {
  return (
    <>
      {/* SECTION 0: Editorial About Hero on Warm Cream #F3F0EA */}
      <section className="relative bg-[#f3f0ea] px-[var(--padding-x)] pt-[108px] pb-14 text-[#1d2b25] md:pt-[150px] md:pb-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-6 text-xs leading-tight font-medium text-[#1d2b25]/80 md:text-sm">
            <p>{SITE_BRAND.taglineLine1}</p>
            <p>{SITE_BRAND.taglineLine2}</p>
          </div>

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
                PAPUA ORIGIN · MULTIDISCIPLINARY · GLOBAL REACH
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

      {/* SECTION 1: Interactive Studio Philosophy (OUR CRAFT) on Bright Pink #FF9EC4 */}
      <section
        data-cursor-color="#0f7a55"
        className="relative bg-[#ff9ec4] px-[var(--padding-x)] py-20 text-[#1d2b25] md:py-28"
      >
        <div className="mx-auto max-w-[1240px]">
          <div className="border-b border-[#0f7a55]/25 pb-7">
            <div className="mb-4 flex items-center gap-1.5 text-[#0f7a55]">
              <AsteriskIcon className="spin-asterisk size-5 md:size-6" />
              <p className="h3-type">OUR CRAFT</p>
            </div>
            <h2 className="h1-type max-w-[720px] leading-[0.92]! text-[#1d2b25]">
              FOUR PRINCIPLES THAT SHAPE{" "}
              <span className="text-[#0f7a55]">EVERY PIXEL.</span>
            </h2>
          </div>

          {/* 2x2 Staggered Editorial Lookbook Spread */}
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {BOND_PILLARS.map((pillar, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const isOffset = idx % 2 === 1;

              return (
                <article
                  key={pillar.id}
                  className={`group flex flex-col ${isOffset ? "md:mt-16" : ""}`}
                >
                  <div
                    className={`relative w-full overflow-hidden border-2 border-[#0f7a55]/20 bg-[#0f7a55] ${
                      isOffset
                        ? "aspect-[4/4.2] rounded-t-[100px] rounded-b-[24px] sm:rounded-t-[140px] md:rounded-t-[160px] md:rounded-b-[28px]"
                        : "aspect-[16/11] rounded-[28px]"
                    }`}
                  >
                    <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                      <PlaceholderArtwork
                        photo={pillar.photo}
                        palette={pillar.palette}
                        label={pillar.title}
                        sublabel={pillar.caption}
                        variant="portrait"
                      />
                    </div>
                    <div className="pointer-events-none absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#1d2b25]/88 px-3.5 py-1 text-[11px] font-medium tracking-wider text-[#f3f0ea] uppercase backdrop-blur-xs">
                      <span className="size-1.5 rounded-full bg-[#ff9ec4]" />
                      <span>{pillar.caption}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-baseline gap-4 border-t border-[#0f7a55]/25 pt-4">
                    <span className="font-headline text-2xl tracking-wider text-[#0f7a55] tabular-nums md:text-3xl">
                      {num}
                    </span>
                    <div>
                      <h3 className="h2-type leading-none text-[#1d2b25] uppercase">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 max-w-[480px] text-[15px] leading-relaxed text-[#1d2b25]/85">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Careers on Emerald #0F7A55 */}
      <section
        data-orange-section="true"
        className="relative flex min-h-[485px] items-center bg-[#0f7a55] py-14 text-[#f3f0ea] md:min-h-[540px] md:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-[var(--padding-x)]">
          <div className="mb-10 flex items-center gap-1.5 text-[#f3f0ea]">
            <AsteriskIcon className="spin-asterisk size-5 text-[#ff9ec4] md:size-6" />
            <p className="h3-type">OUR CAREERS</p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 md:col-span-7">
              <div>
                <h2 className="h2-type max-w-[520px] text-[#f3f0ea]">
                  GREAT WORK STARTS WITH THE RIGHT PEOPLE FINDING EACH OTHER.
                </h2>
                <p className="mt-4 max-w-[500px] text-[15px] leading-relaxed text-[#f3f0ea]/90 md:text-base">
                  If you&apos;re a curious mind, a bold creator, or someone who
                  loves building meaningful digital experiences, reach out with
                  an open application.
                </p>
              </div>

              <ul className="border-t border-[#f3f0ea]/20">
                {OPEN_ROLES.map((role) => (
                  <li key={role.num} className="border-b border-[#f3f0ea]/20">
                    <TransitionLink
                      href="/contact/"
                      data-cursor="APPLY"
                      className="group flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-headline text-xl text-[#ff9ec4] tabular-nums">
                          {role.num}
                        </span>
                        <span className="font-headline text-2xl tracking-wide text-[#f3f0ea] uppercase transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-[#ff9ec4] md:text-3xl">
                          {role.title}
                        </span>
                      </span>
                      <span className="rounded-full border border-[#f3f0ea]/30 px-3 py-1 text-[11px] font-medium tracking-wider text-[#f3f0ea]/80 uppercase group-hover:border-[#ff9ec4] group-hover:text-[#ff9ec4]">
                        {role.mode}
                      </span>
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex md:col-span-5 md:justify-end">
              <TransitionLink
                href="/contact/"
                data-cursor="APPLY"
                className="group flex h-full min-h-[290px] w-full flex-col justify-between rounded-[28px] bg-[#ff9ec4] p-6 text-[#1d2b25] transition-transform duration-300 hover:-translate-y-1 md:max-w-[380px] md:p-8"
              >
                <div className="flex items-center justify-between">
                  <AsteriskIcon className="size-10 text-[#1d2b25] transition-transform duration-500 group-hover:rotate-90" />
                  <span className="font-headline text-xl tracking-wider text-[#1d2b25]/60">
                    01
                  </span>
                </div>

                <div className="mt-8 space-y-2">
                  <h3 className="font-headline text-[26px] uppercase">
                    OPEN APPLICATION
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#1d2b25]/90">
                    We&apos;re always looking for new talent. If you&apos;re
                    interested in a role that&apos;s not currently listed, send us
                    a note and your portfolio—we&apos;ll keep you in mind as soon
                    as it opens.
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 font-headline text-[19px] tracking-wider uppercase underline underline-offset-4">
                  LET&apos;S CONNECT →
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

          <div className="marquee-wrapper w-full overflow-hidden py-3">
            <div className="marquee-track flex items-start gap-5 px-[var(--padding-x)]">
              {CULTURE_MARQUEE.map((card, idx) => (
                <div
                  key={`${card.id}-${idx}`}
                  className={`shrink-0 overflow-hidden bg-[#f3f0ea]/20 transition-transform duration-300 hover:-translate-y-2 ${
                    idx % 2 === 1
                      ? "aspect-[4/4.6] w-[220px] rounded-t-[120px] rounded-b-[24px] sm:w-[270px] md:w-[320px]"
                      : "aspect-[4/3.6] w-[220px] rounded-[24px] sm:w-[270px] md:w-[320px]"
                  }`}
                >
                  <PlaceholderArtwork
                    photo={card.photo}
                    palette={card.palette}
                    label={card.label}
                    sublabel={card.sub}
                    variant="culture"
                  />
                </div>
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
