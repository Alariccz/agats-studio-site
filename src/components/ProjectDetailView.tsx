"use client";

import React from "react";
import type { ProjectItem } from "@/lib/content";
import { slugify } from "@/lib/validation";
import { AsteriskIcon, PlaceholderArtwork, unsplashUrl } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";
import { ArticleProgressBar } from "@/components/ArticleProgressBar";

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
  return (
    <article className="relative min-h-screen bg-[#f3f0ea] text-[#1d2b25]">
      <ArticleProgressBar />

      {/* Top Editorial Header */}
      <div className="mx-auto max-w-[1380px] px-4 pt-[112px] pb-10 md:px-6 md:pt-[152px] md:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1d2b25]/15 pb-6">
          <TransitionLink
            href="/work/"
            data-cursor="BACK"
            className="inline-flex items-center gap-2 font-headline text-lg tracking-wider text-[#1d2b25]/80 uppercase transition-colors hover:text-[#0f7a55] md:text-xl"
          >
            <span aria-hidden="true">←</span>
            <span>ALL SELECTED WORK</span>
          </TransitionLink>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#0f7a55] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#f3f0ea] uppercase">
              {project.category}
            </span>
            {project.year && (
              <span className="rounded-full border border-[#1d2b25]/25 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#1d2b25] uppercase tabular-nums">
                {project.year}
              </span>
            )}
            {project.accentLabel && (
              <span className="rounded-full border border-[#1d2b25]/25 px-3.5 py-1 text-xs font-medium tracking-wider text-[#1d2b25]/75 uppercase">
                {project.accentLabel}
              </span>
            )}
          </div>
        </div>

        {/* Title + Editorial Lead */}
        <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="display-type text-[clamp(3rem,13vw,6.25rem)]! leading-[0.88]! text-[#1d2b25] uppercase md:text-[112px]! xl:text-[148px]!">
              {project.name}
            </h1>
          </div>
          <div className="space-y-5 lg:col-span-5">
            <p className="text-[16px] leading-relaxed text-[#1d2b25]/85 md:text-[19px]">
              {project.summary}
            </p>

            {project.liveUrl && (
              <div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="VISIT"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#1d2b25] px-6 py-3 font-headline text-xl tracking-wider text-[#f3f0ea] uppercase transition-colors duration-200 hover:bg-[#0f7a55]"
                >
                  <span>VISIT LIVE WEBSITE</span>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Hero Visual */}
        <div className="mt-10 overflow-hidden rounded-[28px] border border-[#1d2b25]/10 md:mt-14 md:rounded-[36px]">
          <div className="relative aspect-[16/10] w-full md:aspect-[16/9]">
            <PlaceholderArtwork
              photo={project.photo}
              palette={project.palette}
              label={project.name}
              sublabel={project.accentLabel}
              variant="project"
            />
          </div>
        </div>

        {/* Impact Metrics & Scope Breakdown */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[#1d2b25]/15 pt-10 md:mt-16 md:pt-14 lg:grid-cols-12">
          {/* Left: Impact / Key Results */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-2 text-[#0f7a55]">
              <AsteriskIcon className="spin-asterisk size-5" />
              <h2 className="h3-type text-[#0f7a55]">MEASURABLE IMPACT</h2>
            </div>

            {project.metrics.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[24px] border border-[#1d2b25]/15 bg-white/75 p-6 md:p-7"
                  >
                    <p className="font-headline text-5xl leading-none text-[#0f7a55] md:text-6xl">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-xs font-semibold tracking-wider text-[#1d2b25]/70 uppercase md:text-sm">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#1d2b25]/70">
                Built with measurable creative craft and strategic alignment.
              </p>
            )}
          </div>

          {/* Right: Scope & Deliverables */}
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center gap-2 text-[#1d2b25]">
              <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55]" />
              <h2 className="h3-type">SCOPE &amp; DELIVERABLES</h2>
            </div>

            <ul className="flex flex-wrap gap-2.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[#1d2b25]/35 bg-white/55 px-4 py-1.5 text-xs font-medium text-[#1d2b25] md:text-sm"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Real Case Study Breakdown (Challenge / Solution / Outcome) */}
        {(project.challenge || project.solution || project.outcome) && (
          <div className="mt-14 space-y-8 border-t border-[#1d2b25]/15 pt-10 md:mt-20 md:pt-14">
            <div className="flex items-center gap-2 text-[#1d2b25]">
              <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55]" />
              <h2 className="h3-type">CASE STUDY DEEP DIVE</h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {project.challenge && (
                <div className="rounded-[26px] border border-[#1d2b25]/15 bg-white/75 p-6 md:p-8">
                  <p className="font-headline text-lg tracking-wider text-[#0f7a55] uppercase">
                    01 / THE CHALLENGE
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-line text-[#1d2b25]/85 md:text-base">
                    {project.challenge}
                  </p>
                </div>
              )}

              {project.solution && (
                <div className="rounded-[26px] border border-[#1d2b25]/15 bg-white/75 p-6 md:p-8">
                  <p className="font-headline text-lg tracking-wider text-[#0f7a55] uppercase">
                    02 / OUR APPROACH &amp; SOLUTION
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-line text-[#1d2b25]/85 md:text-base">
                    {project.solution}
                  </p>
                </div>
              )}

              {project.outcome && (
                <div className="rounded-[26px] border border-[#0f7a55]/30 bg-[#0f7a55]/8 p-6 md:p-8">
                  <p className="font-headline text-lg tracking-wider text-[#0f7a55] uppercase">
                    03 / THE OUTCOME
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-line text-[#1d2b25]/90 md:text-base">
                    {project.outcome}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Case Study Visual Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-14 space-y-6 border-t border-[#1d2b25]/15 pt-10 md:mt-20 md:pt-14">
            <div className="flex items-center gap-2 text-[#1d2b25]">
              <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55]" />
              <h2 className="h3-type">PROJECT GALLERY</h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.gallery.map((imgUrl, idx) => (
                <div
                  key={`${imgUrl}-${idx}`}
                  className="overflow-hidden rounded-[24px] border border-[#1d2b25]/10 bg-white/60"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={unsplashUrl(imgUrl, 1400)}
                    alt={`${project.name} showcase ${idx + 1}`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Emerald CTA Banner */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[30px] bg-[#0f7a55] p-8 text-[#f3f0ea] md:mt-20 md:flex-row md:items-center md:p-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest text-[#ff9ec4] uppercase">
              READY TO BUILD SOMETHING SIMILAR?
            </p>
            <h2 className="h2-type mt-2 leading-[1.02]! text-[#f3f0ea]">
              LET&apos;S SHAPE YOUR NEXT LAUNCH TOGETHER.
            </h2>
          </div>

          <TransitionLink
            href="/contact/"
            data-cursor="TALK"
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#ff9ec4] px-7 py-3.5 font-headline text-xl tracking-wider text-[#1d2b25] uppercase transition-colors hover:bg-[#f3f0ea]"
          >
            <span>START A PROJECT</span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <path
                d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </TransitionLink>
        </div>

        {/* More Projects */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-[#1d2b25]/15 pt-10 pb-8 md:mt-24 md:pt-14">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[#1d2b25]">
                <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55]" />
                <h2 className="h3-type">MORE SELECTED WORK</h2>
              </div>
              <TransitionLink
                href="/work/"
                className="font-headline text-lg tracking-wider text-[#0f7a55] uppercase underline underline-offset-4 hover:text-[#1d2b25]"
              >
                VIEW ALL →
              </TransitionLink>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
              {related.map((item, idx) => (
                <TransitionLink
                  key={item.id}
                  href={projectHref(item)}
                  data-cursor="VIEW"
                  className="group flex flex-col focus:outline-none"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-[#1d2b25]/10">
                    <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                      <PlaceholderArtwork
                        photo={item.photo}
                        palette={item.palette}
                        label={item.name}
                        sublabel={item.category}
                        variant="project"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1d2b25]/15 pb-3">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-headline text-lg text-[#0f7a55] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="h2-type text-[#1d2b25] transition-colors group-hover:text-[#0f7a55]">
                        {item.name}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#1d2b25]/25 px-3 py-0.5 text-[11px] font-medium tracking-wide text-[#1d2b25]/75 uppercase">
                      {item.category}
                    </span>
                  </div>
                </TransitionLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
