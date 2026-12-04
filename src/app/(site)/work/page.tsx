"use client";

import React, { useMemo, useState } from "react";
import { PROJECTS, ProjectItem, SITE_BRAND } from "@/lib/content";
import { AsteriskIcon, PlaceholderArtwork } from "@/components/Icons";
import { SplitHeading } from "@/components/SplitHeading";
import { TransitionLink } from "@/components/PageTransition";

const WORK_FILTERS = [
  "All",
  "Digital Presence",
  "Performance & Growth",
] as const;

export default function WorkPage() {
  const [filter, setFilter] = useState<(typeof WORK_FILTERS)[number]>("All");
  const [activeCase, setActiveCase] = useState<ProjectItem | null>(null);

  const featured = PROJECTS[1];
  const otherProjects = useMemo(() => {
    const rest = PROJECTS.filter((p) => p.id !== featured.id);
    if (filter === "All") return rest;
    return PROJECTS.filter((p) => p.category === filter);
  }, [featured.id, filter]);

  return (
    /* Exact padding matching capture/routes/work/README.md: 160 16 48 16 mobile, 160 20 120 20 md+ */
    <section className="relative min-h-screen bg-[#f3f0ea] px-4 pt-[160px] pb-[48px] md:px-5 md:pt-[160px] md:pb-[120px]">
      <div className="mx-auto max-w-[1536px]">
        <div className="mb-8 text-xs leading-tight font-medium text-[#1d2b25]/80 md:text-sm">
          <p>{SITE_BRAND.taglineLine1}</p>
          <p>{SITE_BRAND.taglineLine2}</p>
        </div>

        <div className="text-center">
          <SplitHeading
            lines={["OUR WORK"]}
            className="display-type text-[#1d2b25]"
            fromColor="#9aa59f"
            toColor="#1d2b25"
          />
        </div>

        {/* Featured LATEST WORK showcase */}
        <div className="mx-auto mt-12 grid max-w-[1320px] grid-cols-1 items-center gap-10 md:mt-16 lg:mt-24 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-[460px] space-y-5 lg:col-span-5 lg:mx-0 lg:max-w-none">
            <div className="flex items-center gap-1.5 text-[#0f7a55]">
              <AsteriskIcon className="spin-asterisk size-4 md:size-5" />
              <span className="h3-type text-[#0f7a55]">LATEST WORK</span>
            </div>

            <h2 className="h1-type text-[#1d2b25]">{featured.name}</h2>

            <p className="text-[15px] leading-relaxed text-[#1d2b25] md:text-[19px]">
              {featured.summary}
            </p>

            <ul className="flex flex-wrap gap-[10px]">
              {featured.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[#1d2b25]/45 px-3.5 py-1 text-xs text-[#1d2b25]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-[660px] lg:col-span-7 lg:max-w-none">
            <a
              href={`#${featured.id}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveCase(featured);
              }}
              data-cursor="VIEW"
              className="group block w-full focus:outline-none"
            >
              <div className="scallop-wide-mask relative aspect-[16/10] w-full overflow-hidden">
                <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                  <PlaceholderArtwork
                    photo={featured.photo}
                    palette={featured.palette}
                    label={featured.name}
                    sublabel={featured.accentLabel}
                    variant="project"
                  />
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* SEE MORE OF OUR PROJECTS + filter + 2-column grid */}
        <div className="mx-auto mt-20 max-w-[1380px] md:mt-36 md:pb-24 lg:mt-40 lg:pb-20">
          <h2 className="h1-type text-center text-[#1d2b25] lg:text-[#1d2b25]/60">
            SEE MORE OF OUR PROJECTS
          </h2>

          <ul className="mt-6 flex flex-col items-center justify-center gap-3 text-[15px] md:flex-row md:gap-9">
            {WORK_FILTERS.map((item) => {
              const active = item === filter;
              return (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`inline-flex items-center gap-2 transition-colors ${
                      active
                        ? "font-semibold text-[#0f7a55]"
                        : "text-[#1d2b25]/65 hover:text-[#1d2b25]"
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full ${
                        active ? "bg-[#0f7a55]" : "bg-[#1d2b25]/45"
                      }`}
                    />
                    {item}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {otherProjects.map((project) => (
              <a
                key={project.id}
                href={`#${project.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCase(project);
                }}
                data-cursor="VIEW"
                className="group flex flex-col items-center text-center focus:outline-none"
              >
                <div className="scallop-wide-mask relative aspect-[16/10.5] w-full overflow-hidden md:aspect-[16/11.5]">
                  <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                    <PlaceholderArtwork
                      photo={project.photo}
                      palette={project.palette}
                      label={project.name}
                      sublabel={project.category}
                      variant="project"
                    />
                  </div>
                </div>
                <h3 className="h1-type mt-5 text-[#1d2b25] transition-colors duration-300 lg:text-[#9aa59f] lg:group-hover:text-[#1d2b25]">
                  {project.name}
                </h3>
              </a>
            ))}
          </div>
        </div>
      </div>

      {activeCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCase.name}
          onClick={() => setActiveCase(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1d2b25]/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-[#f3f0ea] p-6 text-[#1d2b25] shadow-2xl md:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-xs font-semibold tracking-wider text-[#0f7a55] uppercase">
                {activeCase.category} — {activeCase.accentLabel}
              </span>
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setActiveCase(null)}
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#1d2b25] text-sm text-[#f3f0ea] hover:bg-[#0f7a55]"
              >
                ✕
              </button>
            </div>

            <h2 className="h1-type mt-3 text-[#1d2b25]">{activeCase.name}</h2>

            <div className="scallop-wide-mask mt-5 aspect-[16/9] w-full overflow-hidden">
              <PlaceholderArtwork
                photo={activeCase.photo}
                palette={activeCase.palette}
                label={activeCase.name}
                sublabel={activeCase.accentLabel}
                variant="project"
              />
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-[#1d2b25]/85 md:text-base">
              {activeCase.summary}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {activeCase.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-[#1d2b25]/20 bg-white/60 p-4"
                >
                  <p className="font-headline text-4xl text-[#0f7a55]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-[#1d2b25]/75 uppercase">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {activeCase.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[#1d2b25]/40 px-3 py-1 text-xs text-[#1d2b25]"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <TransitionLink
                href="/contact/"
                onClick={() => setActiveCase(null)}
                className="inline-flex items-center gap-2 font-headline text-2xl tracking-wide text-[#0f7a55] underline underline-offset-4 hover:text-[#1d2b25]"
              >
                START A SIMILAR PROJECT →
              </TransitionLink>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
