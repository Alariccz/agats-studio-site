"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import type { ManagedProject } from "@/lib/projects-repository";
import { slugify } from "@/lib/validation";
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
  const gridRef = useRef<HTMLDivElement | null>(null);

  const projectHref = (p: { id: string; name: string }) =>
    `/work/${slugify(p.name) || p.id}/`;

  const visibleProjects = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [projects, filter]
  );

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

  return (
    <section className="relative min-h-screen bg-[#f3f0ea] px-4 pt-[108px] pb-[48px] md:px-5 md:pt-[150px] md:pb-[120px]">
      <div className="mx-auto max-w-[1536px]">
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
            {projects.length > 0 && (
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
            )}
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="mx-auto mt-14 max-w-[1380px] rounded-[28px] border border-[#1d2b25]/15 bg-white/55 px-6 py-16 text-center md:mt-20 md:px-12 md:py-24">
            <div className="inline-flex items-center gap-2 text-[#0f7a55]">
              <AsteriskIcon className="spin-asterisk size-5 md:size-6" />
              <span className="h3-type">PORTFOLIO</span>
            </div>
            <h2 className="display-type mt-5 text-[clamp(2.4rem,9vw,4.8rem)]! leading-[0.9]! text-[#1d2b25]">
              CASE STUDIES COMING SOON.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-[#1d2b25]/75 md:text-base">
              We are curating and publishing verified client case studies from
              our studio archive. Want to see relevant work privately or start a
              brief together?
            </p>
            <div className="mt-8">
              <TransitionLink
                href="/contact/"
                data-cursor="TALK"
                className="inline-flex items-center gap-2 rounded-full bg-[#0f7a55] px-7 py-3.5 font-headline text-xl tracking-wider text-[#f3f0ea] uppercase transition-colors hover:bg-[#1d2b25]"
              >
                <span>START A CONVERSATION ↗</span>
              </TransitionLink>
            </div>
          </div>
        ) : visibleProjects.length === 0 ? (
          <div className="mx-auto mt-12 max-w-[1380px] rounded-2xl border border-[#1d2b25]/15 bg-white/50 p-8 text-center md:mt-16">
            <p className="text-sm text-[#1d2b25]/75">
              No published case studies in{" "}
              <span className="font-semibold text-[#1d2b25]">
                {filter}
              </span>{" "}
              yet.
            </p>
            <button
              type="button"
              onClick={() => setFilter("All")}
              className="mt-4 rounded-full bg-[#1d2b25] px-5 py-2 font-headline text-sm tracking-wider text-[#f3f0ea] uppercase transition-colors hover:bg-[#0f7a55]"
            >
              SHOW ALL WORK
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="mx-auto mt-12 grid max-w-[1380px] grid-cols-1 gap-10 md:mt-16 md:grid-cols-2 md:gap-12"
          >
            {visibleProjects.map((project, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const topMetric = project.metrics[0];
              return (
                <TransitionLink
                  key={project.id}
                  href={projectHref(project)}
                  data-work-card=""
                  data-cursor="VIEW"
                  className="group flex flex-col focus:outline-none"
                >
                  <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-[28px] border border-[#1d2b25]/10 md:aspect-[16/11]">
                    <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                      <PlaceholderArtwork
                        photo={project.photo}
                        palette={project.palette}
                        alt={`${project.name} project preview`}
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
                      <h2 className="h2-type text-[#1d2b25] transition-colors duration-300 group-hover:text-[#0f7a55]">
                        {project.name}
                      </h2>
                    </div>
                    <span className="rounded-full border border-[#1d2b25]/25 px-3 py-1 text-[11px] font-medium tracking-wide text-[#1d2b25]/75 uppercase">
                      {project.category}
                    </span>
                  </div>
                </TransitionLink>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
