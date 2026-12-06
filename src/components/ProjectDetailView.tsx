"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectItem } from "@/lib/content";
import { slugify } from "@/lib/validation";
import { EASE_OUT, prefersReducedMotion } from "@/lib/motion";
import {
  AsteriskIcon,
  PlaceholderArtwork,
  unsplashUrl,
} from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";
import { ArticleProgressBar } from "@/components/ArticleProgressBar";

gsap.registerPlugin(ScrollTrigger);

function projectHref(project: Pick<ProjectItem, "id" | "name">): string {
  return `/work/${slugify(project.name) || project.id}/`;
}

export function ProjectDetailView({
  project,
  related,
}: {
  project: ProjectItem;
  related: ProjectItem[];
}) {
  const articleRef = useRef<HTMLElement | null>(null);
  const heroFrameRef = useRef<HTMLDivElement | null>(null);
  const heroMediaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!articleRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const revealEls =
        articleRef.current?.querySelectorAll<HTMLElement>("[data-case-reveal]");
      if (revealEls && revealEls.length > 0) {
        gsap.fromTo(
          revealEls,
          { y: 22, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: EASE_OUT,
            clearProps: "transform,opacity",
          }
        );
      }

      if (heroFrameRef.current && heroMediaRef.current) {
        gsap.fromTo(
          heroMediaRef.current,
          { scale: 1.06 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: heroFrameRef.current,
              start: "top 90%",
              end: "bottom 20%",
              scrub: true,
            },
          }
        );
      }
    }, articleRef);

    return () => ctx.revert();
  }, [project.id]);

  const featuredNext = related[0];
  const secondaryRelated = related.slice(1);
  const hasNarrative = Boolean(
    project.challenge || project.solution || project.outcome
  );

  return (
    <article
      ref={articleRef}
      className="relative min-h-screen bg-[#f3f0ea] text-[#1d2b25]"
    >
      <ArticleProgressBar />

      {/* Section 1: Editorial Magazine Masthead */}
      <div className="mx-auto max-w-[1440px] px-[var(--padding-x)] pt-[108px] pb-16 md:pt-[148px] md:pb-24">
        <div
          data-case-reveal
          className="flex flex-wrap items-center justify-between gap-4 pb-6"
        >
          <TransitionLink
            href="/work/"
            data-cursor="BACK"
            className="inline-flex items-center gap-2 font-headline text-lg tracking-wider text-[#1d2b25]/80 uppercase transition-colors hover:text-[#0f7a55] md:text-xl"
          >
            <span aria-hidden="true">←</span>
            <span>WORK INDEX</span>
          </TransitionLink>

          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/75 uppercase">
            <AsteriskIcon className="spin-asterisk size-4 text-[#0f7a55]" />
            <span>
              CASE STUDY · {project.accentLabel || project.year || "AGATS"}
            </span>
          </div>
        </div>

        {/* Full-Width Monumental Title Block */}
        <div data-case-reveal className="py-4 md:py-6">
          <h1 className="display-type flex flex-wrap items-baseline gap-x-4 gap-y-2 text-[clamp(3.4rem,15vw,7rem)]! leading-[0.86]! text-[#1d2b25] uppercase md:text-[132px]! xl:text-[176px]!">
            <span>{project.name}</span>
            <span
              className="inline-flex shrink-0 self-center text-[#ff9ec4]"
              aria-hidden="true"
            >
              <AsteriskIcon className="spin-asterisk size-8 sm:size-12 md:size-16 lg:size-20" />
            </span>
          </h1>
        </div>

        {/* 4-Column Swiss Hairline Metadata Bar */}
        <div
          data-case-reveal
          className="mt-6 grid grid-cols-2 border-y border-[#1d2b25]/20 lg:grid-cols-4"
        >
          <div className="border-r border-b border-[#1d2b25]/20 py-4 pr-4 lg:border-b-0">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/55 uppercase">
              CLIENT
            </p>
            <p className="mt-1.5 font-headline text-2xl leading-none text-[#1d2b25] uppercase md:text-[28px]">
              {project.name}
            </p>
          </div>

          <div className="border-b border-[#1d2b25]/20 py-4 pl-4 lg:border-r lg:border-b-0 lg:px-6">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/55 uppercase">
              DISCIPLINE
            </p>
            <p className="mt-1.5 font-headline text-2xl leading-none text-[#0f7a55] uppercase md:text-[28px]">
              {project.category}
            </p>
          </div>

          <div className="border-r border-[#1d2b25]/20 py-4 pr-4 lg:px-6">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/55 uppercase">
              YEAR
            </p>
            <p className="mt-1.5 font-headline text-2xl leading-none text-[#1d2b25] uppercase tabular-nums md:text-[28px]">
              {project.year || "2026"}
            </p>
          </div>

          <div className="flex flex-col justify-center py-4 pl-4 lg:pl-6">
            {project.liveUrl ? (
              <>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/55 uppercase">
                  LIVE SITE
                </p>
                <div className="mt-1.5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="VISIT"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#0f7a55] py-1.5 pr-2 pl-4 font-headline text-lg tracking-wider text-[#f3f0ea] uppercase transition-colors duration-200 hover:bg-[#1d2b25] md:text-xl"
                  >
                    <span>VISIT LIVE</span>
                    <span
                      className="relative inline-flex size-7 items-center justify-center overflow-hidden rounded-full bg-[#ff9ec4] text-[#1d2b25]"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-4 group-hover:-translate-y-4"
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
                        className="absolute size-3.5 -translate-x-4 translate-y-4 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
                      >
                        <path
                          d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </a>
                </div>
              </>
            ) : (
              <>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/55 uppercase">
                  DELIVERABLES
                </p>
                <p className="mt-1.5 font-headline text-2xl leading-none text-[#1d2b25] uppercase tabular-nums md:text-[28px]">
                  {project.tags.length} DELIVERABLES
                </p>
              </>
            )}
          </div>
        </div>

        {/* Section 2: Architectural Arch Hero Visual */}
        <div
          ref={heroFrameRef}
          data-case-reveal
          className="mt-10 overflow-hidden rounded-t-[84px] rounded-b-[24px] border border-[#1d2b25]/12 sm:rounded-t-[140px] md:mt-14 md:rounded-t-[200px] md:rounded-b-[32px]"
        >
          <div
            ref={heroMediaRef}
            className="relative aspect-[16/10] w-full will-change-transform md:aspect-[16/8.6]"
          >
            <PlaceholderArtwork
              photo={project.photo}
              palette={project.palette}
              label={project.name}
              sublabel={project.accentLabel}
              variant="project"
            />
          </div>
        </div>

        {/* Section 3: Asymmetric 12-Column Editorial Case Story */}
        <div className="mt-14 grid grid-cols-1 gap-12 md:mt-20 lg:grid-cols-12 lg:gap-0">
          {/* Left Sticky Brief Rail */}
          <aside className="lg:col-span-4 lg:pr-10 xl:pr-14">
            <div className="space-y-8 lg:sticky lg:top-[108px]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#0f7a55] uppercase">
                  OVERVIEW
                </p>
                <p className="mt-3 text-[17px] leading-[1.65] text-[#1d2b25]/90 md:text-[19px]">
                  {project.summary}
                </p>
              </div>

              {project.tags.length > 0 && (
                <div>
                  <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/60 uppercase">
                    SCOPE &amp; DELIVERABLES
                  </p>
                  <ul className="divide-y divide-[#1d2b25]/15 border-y border-[#1d2b25]/15">
                    {project.tags.map((tag, idx) => (
                      <li
                        key={tag}
                        className="flex items-baseline justify-between gap-4 py-3 text-sm font-medium text-[#1d2b25]"
                      >
                        <span className="font-headline text-base text-[#0f7a55] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1">{tag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.liveUrl && (
                <div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="VISIT"
                    className="group inline-flex items-center gap-2 rounded-full border border-[#0f7a55]/35 px-5 py-2.5 font-headline text-lg tracking-wider text-[#0f7a55] uppercase transition-colors hover:border-[#0f7a55] hover:bg-[#0f7a55] hover:text-[#f3f0ea]"
                  >
                    <span>LAUNCH LIVE WEBSITE</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              )}
            </div>
          </aside>

          {/* Right Narrative & Impact Stage */}
          <div className="lg:col-span-8 lg:border-l lg:border-[#1d2b25]/15 lg:pl-12 xl:pl-16">
            {/* Monumental Impact Strip */}
            {project.metrics.length > 0 && (
              <div
                className={`grid grid-cols-1 divide-y divide-[#1d2b25]/15 border-b border-[#1d2b25]/15 pb-10 sm:divide-x sm:divide-y-0 ${
                  project.metrics.length >= 3
                    ? "sm:grid-cols-3"
                    : "sm:grid-cols-2"
                }`}
              >
                {project.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`py-4 sm:py-0 ${
                      idx === 0
                        ? "sm:pr-8"
                        : idx === project.metrics.length - 1
                        ? "sm:pl-8"
                        : "sm:px-8"
                    }`}
                  >
                    <p className="font-headline text-[64px] leading-[0.88] text-[#0f7a55] tabular-nums md:text-[84px]">
                      {metric.value}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span
                        className="inline-block size-2 rounded-full bg-[#ff9ec4]"
                        aria-hidden="true"
                      />
                      <p className="text-xs font-semibold tracking-[0.12em] text-[#1d2b25]/75 uppercase md:text-[13px]">
                        {metric.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Unboxed Editorial Chapters */}
            {hasNarrative ? (
              <div>
                {project.challenge && (
                  <section className="border-b border-[#1d2b25]/15 py-10">
                    <div className="flex items-baseline gap-3">
                      <span className="font-headline text-2xl text-[#0f7a55] tabular-nums">
                        01
                      </span>
                      <h2 className="h2-type text-[#1d2b25]">THE CHALLENGE</h2>
                    </div>
                    <p className="mt-4 max-w-[64ch] text-base leading-[1.75] whitespace-pre-line text-[#1d2b25]/85 md:text-[17px]">
                      {project.challenge}
                    </p>
                  </section>
                )}

                {project.solution && (
                  <section className="border-b border-[#1d2b25]/15 py-10">
                    <div className="flex items-baseline gap-3">
                      <span className="font-headline text-2xl text-[#0f7a55] tabular-nums">
                        02
                      </span>
                      <h2 className="h2-type text-[#1d2b25]">
                        APPROACH &amp; SOLUTION
                      </h2>
                    </div>
                    <p className="mt-4 max-w-[64ch] text-base leading-[1.75] whitespace-pre-line text-[#1d2b25]/85 md:text-[17px]">
                      {project.solution}
                    </p>
                  </section>
                )}

                {project.outcome && (
                  <section className="mt-10 rounded-[28px] bg-[#0f7a55] p-8 text-[#f3f0ea] md:p-11">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#ff9ec4] uppercase">
                      <AsteriskIcon className="spin-asterisk size-4" />
                      <span>03 / THE OUTCOME</span>
                    </div>
                    <h2 className="h2-type mt-3 text-[#f3f0ea]">
                      MEASURABLE RESULT
                    </h2>
                    <p className="mt-4 max-w-[64ch] text-base leading-[1.75] whitespace-pre-line text-[#f3f0ea]/90 md:text-[17px]">
                      {project.outcome}
                    </p>
                  </section>
                )}
              </div>
            ) : (
              <div className="py-10">
                <p className="max-w-[60ch] text-base leading-[1.75] text-[#1d2b25]/80 md:text-[17px]">
                  Crafted end-to-end with strategic positioning, distinctive
                  visual architecture, and kinetic motion systems engineered to
                  convert.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Section 4: Rhythmic 1+2 Magazine Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-16 space-y-8 border-t border-[#1d2b25]/15 pt-12 md:mt-24 md:pt-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[#1d2b25]">
                <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55]" />
                <h2 className="h3-type">VISUAL SHOWCASE</h2>
              </div>
              <span className="text-xs font-semibold tracking-[0.14em] text-[#1d2b25]/60 uppercase tabular-nums">
                {String(project.gallery.length).padStart(2, "0")} FRAMES
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              {project.gallery.map((imgUrl, idx) => {
                const isWide = idx % 3 === 0;
                return (
                  <figure
                    key={`${imgUrl}-${idx}`}
                    className={`group ${isWide ? "md:col-span-2" : ""}`}
                  >
                    <div className="overflow-hidden rounded-[24px] border border-[#1d2b25]/10 md:rounded-[28px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={unsplashUrl(imgUrl, isWide ? 1800 : 1200)}
                        alt={`${project.name} showcase ${idx + 1}`}
                        loading="lazy"
                        className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                          isWide ? "aspect-[16/9]" : "aspect-[4/3]"
                        }`}
                      />
                    </div>
                    <figcaption className="mt-3 flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/60 uppercase">
                      <span className="tabular-nums">
                        FIG. {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{project.name}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        )}

        {/* Section 5: Awwwards-Style Next Case Study + Pink Studio Strip */}
        {featuredNext && (
          <div className="mt-16 md:mt-24">
            <TransitionLink
              href={projectHref(featuredNext)}
              data-cursor="NEXT"
              className="group grid grid-cols-1 items-center gap-8 border-y border-[#1d2b25]/20 py-10 transition-colors md:grid-cols-12 md:py-14 focus:outline-none"
            >
              <div className="md:col-span-7">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#0f7a55] uppercase">
                  <span>NEXT CASE STUDY</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
                <h2 className="display-type mt-3 text-[clamp(2.8rem,11vw,5.5rem)]! leading-[0.88]! text-[#1d2b25] uppercase transition-colors duration-300 group-hover:text-[#0f7a55] md:text-[104px]!">
                  {featuredNext.name}
                </h2>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#0f7a55] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#f3f0ea] uppercase">
                    {featuredNext.category}
                  </span>
                  {featuredNext.year && (
                    <span className="rounded-full border border-[#1d2b25]/25 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#1d2b25]/75 uppercase tabular-nums">
                      {featuredNext.year}
                    </span>
                  )}
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[80px] rounded-b-[20px] border border-[#1d2b25]/12">
                  <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                    <PlaceholderArtwork
                      photo={featuredNext.photo}
                      palette={featuredNext.palette}
                      label={featuredNext.name}
                      sublabel={featuredNext.category}
                      variant="project"
                    />
                  </div>
                </div>
              </div>
            </TransitionLink>

            {secondaryRelated.length > 0 && (
              <div className="divide-y divide-[#1d2b25]/15 border-b border-[#1d2b25]/15">
                {secondaryRelated.map((item) => (
                  <TransitionLink
                    key={item.id}
                    href={projectHref(item)}
                    data-cursor="VIEW"
                    className="group flex flex-wrap items-center justify-between gap-4 py-5 transition-colors hover:text-[#0f7a55]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/55 uppercase">
                        ALSO IN SELECTED WORK
                      </span>
                      <span className="font-headline text-2xl tracking-wide uppercase md:text-3xl">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full border border-[#1d2b25]/25 px-3 py-0.5 text-[11px] font-medium tracking-wider text-[#1d2b25]/75 uppercase">
                        {item.category}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-headline text-xl transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </div>
                  </TransitionLink>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Bright Pink Studio CTA Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#ff9ec4] p-8 text-[#1d2b25] md:mt-16 md:flex-row md:items-center md:p-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/75 uppercase">
              READY TO COLLABORATE?
            </p>
            <h2 className="h2-type mt-2 leading-[1.02]! text-[#1d2b25]">
              HAVE A PROJECT LIKE THIS?
            </h2>
          </div>

          <TransitionLink
            href="/contact/"
            data-cursor="TALK"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#0f7a55] py-2.5 pr-3 pl-7 font-headline text-xl tracking-wider text-[#f3f0ea] uppercase transition-colors duration-200 hover:bg-[#1d2b25]"
          >
            <span>START A PROJECT</span>
            <span
              className="relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full bg-[#ff9ec4] text-[#1d2b25]"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-5 group-hover:-translate-y-5"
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
                className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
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
    </article>
  );
}
