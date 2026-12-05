"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { PROJECTS, ProjectItem, SITE_BRAND } from "@/lib/content";
import type { ManagedProject } from "@/lib/projects-repository";
import { DUR, EASE_OUT, STAGGER, prefersReducedMotion } from "@/lib/motion";
import { AsteriskIcon, PlaceholderArtwork } from "@/components/Icons";
import { SplitHeading } from "@/components/SplitHeading";
import { TransitionLink } from "@/components/PageTransition";

const WORK_FILTERS = [
  "All",
  "Digital Presence",
  "Performance & Growth",
  "Creative Solutions",
] as const;

export function WorkPageClient({ projects }: { projects: ManagedProject[] }) {
  const [filter, setFilter] = useState<(typeof WORK_FILTERS)[number]>("All");
  const [activeCase, setActiveCase] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const list = projects.length > 0 ? projects : PROJECTS.map((p, i) => ({
    ...p,
    featured: i === 1,
    active: true,
    sortOrder: i,
    createdAt: "",
    updatedAt: "",
  }));

  const featured = list.find((p) => p.featured) ?? list[0];
  const otherProjects = useMemo(() => {
    const rest = list.filter((p) => p.id !== featured.id);
    if (filter === "All") return rest;
    return list.filter((p) => p.category === filter);
  }, [list, featured.id, filter]);

  // Smooth GSAP stagger reveal on filter switch
  useEffect(() => {
    if (!gridRef.current || prefersReducedMotion()) return;
    const cards = gridRef.current.querySelectorAll("[data-work-card]");
    if (!cards.length) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0.2, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: DUR.fast,
          stagger: STAGGER.item,
          ease: EASE_OUT,
          clearProps: "transform,opacity",
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [filter]);

  // Close active case modal on Escape
  useEffect(() => {
    if (!activeCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCase(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCase]);

  return (
    <section className="relative min-h-screen bg-[#f3f0ea] px-4 pt-[108px] pb-[48px] md:px-5 md:pt-[150px] md:pb-[120px]">
      <div className="mx-auto max-w-[1536px]">
        <div className="mb-6 text-xs leading-tight font-medium text-[#1d2b25]/80 md:text-sm">
          <p>{SITE_BRAND.taglineLine1}</p>
          <p>{SITE_BRAND.taglineLine2}</p>
        </div>

        {/* Asymmetric Awwwards Editorial Header + Filter Pills */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#1d2b25]/15 pb-8 lg:flex-row lg:items-end">
          <SplitHeading
            lines={["SELECTED", "WORK"]}
            className="display-type text-[clamp(3.2rem,14.5vw,6.25rem)]! text-[#1d2b25] md:text-[120px]! xl:text-[170px]!"
            fromColor="#9aa59f"
            toColor="#1d2b25"
          />

          <div className="flex max-w-xl flex-col items-start gap-4 lg:items-end lg:text-right">
            <p className="text-[15px] leading-relaxed text-[#1d2b25]/80 md:text-base">
              Selected brand systems, campaigns, and kinetic digital experiences
              shaped with measurable momentum.
            </p>
            <ul className="flex flex-wrap gap-2 lg:justify-end">
              {WORK_FILTERS.map((item) => {
                const active = item === filter;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => setFilter(item)}
                      className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide uppercase transition-colors md:text-[13px] ${
                        active
                          ? "bg-[#0f7a55] text-[#f3f0ea]"
                          : "border border-[#1d2b25]/25 text-[#1d2b25]/75 hover:border-[#0f7a55] hover:text-[#0f7a55]"
                      }`}
                    >
                      {item}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Featured LATEST WORK showcase */}
        <div className="mx-auto mt-12 grid max-w-[1380px] grid-cols-1 items-center gap-10 md:mt-16 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-[460px] space-y-5 lg:col-span-5 lg:mx-0 lg:max-w-none">
            <div className="flex items-center gap-1.5 text-[#0f7a55]">
              <AsteriskIcon className="spin-asterisk size-4 md:size-5" />
              <span className="h3-type text-[#0f7a55]">FEATURED CASE</span>
            </div>

            <h2 className="h1-type text-[#1d2b25]">{featured.name}</h2>

            <p className="text-[15px] leading-relaxed text-[#1d2b25] md:text-[18px]">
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

          <div className="mx-auto w-full max-w-[680px] lg:col-span-7 lg:max-w-none">
            <a
              href={`#${featured.id}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveCase(featured);
              }}
              data-cursor="VIEW"
              className="group block w-full focus:outline-none"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] border border-[#1d2b25]/10">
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

        {/* MORE PROJECTS editorial grid */}
        <div className="mx-auto mt-20 max-w-[1380px] border-t border-[#1d2b25]/15 pt-10 md:mt-28 md:pt-12">
          <div className="flex items-center gap-1.5 text-[#1d2b25]">
            <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
            <h2 className="h3-type">MORE PROJECTS</h2>
          </div>

          <div
            ref={gridRef}
            className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12"
          >
            {otherProjects.map((project, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const topMetric = project.metrics[0];
              return (
                <a
                  key={project.id}
                  href={`#${project.id}`}
                  data-work-card=""
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveCase(project);
                  }}
                  data-cursor="VIEW"
                  className="group flex flex-col focus:outline-none"
                >
                  <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-[28px] border border-[#1d2b25]/10 md:aspect-[16/11]">
                    <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                      <PlaceholderArtwork
                        photo={project.photo}
                        palette={project.palette}
                        label={project.name}
                        sublabel={project.category}
                        variant="project"
                      />
                    </div>
                    {topMetric && (
                      <div className="pointer-events-none absolute bottom-4 left-4 z-10 inline-flex translate-y-2 items-center gap-2 rounded-full bg-[#1d2b25]/90 px-4 py-1.5 text-xs opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="font-semibold text-[#ff9ec4]">
                          {topMetric.value}
                        </span>
                        <span className="text-[#f3f0ea]/90 uppercase">
                          {topMetric.label}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-[#1d2b25]/15 pb-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-headline text-xl text-[#0f7a55] tabular-nums md:text-2xl">
                        {num}
                      </span>
                      <h3 className="h2-type text-[#1d2b25] transition-colors duration-300 group-hover:text-[#0f7a55]">
                        {project.name}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#1d2b25]/25 px-3 py-1 text-[11px] font-medium tracking-wide text-[#1d2b25]/75 uppercase">
                      {project.category}
                    </span>
                  </div>
                </a>
              );
            })}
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

            <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-[#1d2b25]/10">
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
