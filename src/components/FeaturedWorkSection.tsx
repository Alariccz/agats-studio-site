"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useNearViewport } from "./useNearViewport";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectItem } from "@/lib/content";
import { slugify } from "@/lib/validation";
import {
  DUR,
  EASE_OUT,
  STAGGER,
  prefersReducedMotion,
} from "@/lib/motion";
import { AsteriskIcon, PlaceholderArtwork } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedWorkSection({
  projects,
}: {
  projects?: ProjectItem[];
}) {
  // Home shows only the first three projects, in the order set in the admin panel.
  const items = (projects ?? []).slice(0, 3);
  const sectionRef = useRef<HTMLElement | null>(null);
  const near = useNearViewport(sectionRef);
  const revealed = useRef(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);
  const quickRotRef = useRef<gsap.QuickToFunc | null>(null);
  const lastClientXRef = useRef<number | null>(null);
  const rotResetTimerRef = useRef<number | null>(null);

  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  // One-by-one reveal & scroll-driven focus highlight across each project row
  useEffect(() => {
    if (!near || !sectionRef.current || items.length === 0) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const rows = rowRefs.current.filter(Boolean) as HTMLDivElement[];

      if (!reduced && !revealed.current && rows.length > 0) {
        // The start state applies now, before the rows scroll into view, so they never jump.
        gsap.fromTo(
          rows,
          { opacity: 0.2, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: DUR.base,
            stagger: STAGGER.card,
            ease: EASE_OUT,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
              onEnter: () => {
                revealed.current = true;
              },
            },
          }
        );
      }

      rows.forEach((row, idx) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 62%",
          end: "bottom 38%",
          onEnter: () => setHighlightedIndex(idx),
          onEnterBack: () => setHighlightedIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [items.length, near]);

  // Floating cursor-following preview card with velocity tilt (desktop fine pointer only)
  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!near || !list || !preview || items.length === 0 || prefersReducedMotion()) return;

    const isCoarse =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(hover: none)").matches;
    if (isCoarse) return;

    gsap.set(preview, { xPercent: -50, yPercent: -55, scale: 0.85, opacity: 0 });
    quickXRef.current = gsap.quickTo(preview, "x", { duration: 0.35, ease: "power3.out" });
    quickYRef.current = gsap.quickTo(preview, "y", { duration: 0.35, ease: "power3.out" });
    quickRotRef.current = gsap.quickTo(preview, "rotation", { duration: 0.3, ease: "power3.out" });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      quickXRef.current?.(e.clientX);
      quickYRef.current?.(e.clientY);

      if (lastClientXRef.current !== null) {
        const dx = e.clientX - lastClientXRef.current;
        const tilt = Math.max(-8, Math.min(8, dx * 0.35));
        quickRotRef.current?.(tilt);
        if (rotResetTimerRef.current !== null) {
          window.clearTimeout(rotResetTimerRef.current);
        }
        rotResetTimerRef.current = window.setTimeout(() => {
          quickRotRef.current?.(0);
        }, 120);
      }
      lastClientXRef.current = e.clientX;
    };

    const onPointerLeave = () => {
      lastClientXRef.current = null;
      setHoveredIdx(null);
      quickRotRef.current?.(0);
    };

    list.addEventListener("pointermove", onPointerMove, { passive: true });
    list.addEventListener("pointerleave", onPointerLeave);

    return () => {
      list.removeEventListener("pointermove", onPointerMove);
      list.removeEventListener("pointerleave", onPointerLeave);
      if (rotResetTimerRef.current !== null) {
        window.clearTimeout(rotResetTimerRef.current);
      }
    };
  }, [items.length, near]);

  // Show/hide floating preview card cleanly based on hovered collapsed row
  const showPreview = near && hoveredIdx !== null && expandedIndex === null;
  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;
    if (!near) {
      preview.style.opacity = "0";
      setHoveredIdx(null);
      return;
    }
    const tween = gsap.to(preview, {
      scale: showPreview ? 1 : 0.85,
      opacity: showPreview ? 1 : 0,
      duration: 0.25,
      ease: EASE_OUT,
    });
    return () => { tween.kill(); };
  }, [showPreview, near]);

  // Animate detail panel when a user clicks an item open
  useEffect(() => {
    if (expandedIndex === null || !detailRef.current) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        detailRef.current,
        reduced ? { opacity: 0.25 } : { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: DUR.fast, ease: EASE_OUT }
      );
    }, detailRef);
    return () => ctx.revert();
  }, [expandedIndex]);

  const handleToggle = (idx: number) => {
    setHighlightedIndex(idx);
    setExpandedIndex((prev) => (prev === idx ? null : idx));
  };

  if (items.length === 0) {
    return null;
  }

  const previewProject = hoveredIdx !== null ? items[hoveredIdx] ?? items[0] : items[0];

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-[#f3f0ea] p-[var(--padding-x)]"
    >
      <div className="mb-6 flex items-center gap-1.5 text-[#1d2b25]">
        <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
        <p className="h3-type">FEATURED WORK</p>
      </div>

      {/* Floating cursor-following preview card (desktop hover over collapsed row) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[300px] overflow-hidden rounded-[20px] border-2 border-[#f3f0ea] bg-[#1d2b25] opacity-0 shadow-2xl will-change-transform lg:block"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <PlaceholderArtwork
            photo={previewProject.photo}
            palette={previewProject.palette}
            label={previewProject.name}
            sublabel={previewProject.accentLabel}
            variant="project"
          />
        </div>
        <div className="flex items-center justify-between gap-3 bg-[#1d2b25] px-4 py-2.5 text-xs">
          <span className="font-semibold tracking-wider text-[#ff9ec4] uppercase">
            {previewProject.metrics[0]?.value}
          </span>
          <span className="truncate font-medium tracking-wide text-[#f3f0ea]/85 uppercase">
            {previewProject.metrics[0]?.label}
          </span>
        </div>
      </div>

      {/* Left-aligned numbered editorial index */}
      <div
        ref={listRef}
        className="mx-auto flex w-full max-w-[1240px] flex-col py-8 md:py-12"
      >
        {items.map((project, idx) => {
          const isExpanded = idx === expandedIndex;
          const isHighlighted = idx === highlightedIndex || isExpanded;
          const num = String(idx + 1).padStart(2, "0");

          return (
            <div
              key={project.id}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              onMouseEnter={() => {
                setHighlightedIndex(idx);
                setHoveredIdx(idx);
              }}
              className="w-full border-b border-[#1d2b25]/15 py-5 first:border-t md:py-7"
            >
              <div className="flex w-full items-center justify-between gap-4">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => handleToggle(idx)}
                  data-cursor={isExpanded ? "CLOSE" : "VIEW"}
                  className="group flex flex-1 items-baseline gap-3 text-left focus:outline-none md:gap-8"
                >
                  <span
                    className={`font-headline text-2xl tracking-wider tabular-nums transition-colors duration-300 md:text-3xl ${
                      isHighlighted ? "text-[#0f7a55]" : "text-[#9aa59f]"
                    }`}
                  >
                    {num}
                  </span>
                  <h2
                    className={`display-type text-[clamp(2.4rem,11vw,5.2rem)]! leading-[0.88]! uppercase transition-colors duration-300 md:text-[120px]! xl:text-[170px]! ${
                      isHighlighted
                        ? "text-[#1d2b25]"
                        : "text-[#1d2b25] group-hover:text-[#1d2b25] lg:text-[#9aa59f]"
                    }`}
                  >
                    {project.name}
                  </h2>
                </button>

                <div className="flex shrink-0 items-center gap-4">
                  <span className="hidden rounded-full border border-[#1d2b25]/25 px-3.5 py-1 text-xs font-medium tracking-wide text-[#1d2b25]/75 uppercase md:inline-block">
                    {project.category}
                  </span>
                  <button
                    type="button"
                    aria-label={`${isExpanded ? "Collapse" : "Expand"} ${project.name}`}
                    onClick={() => handleToggle(idx)}
                    data-cursor={isExpanded ? "CLOSE" : "VIEW"}
                    className={`flex size-10 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none md:size-11 ${
                      isExpanded
                        ? "border-[#1d2b25] bg-[#1d2b25] text-[#f3f0ea]"
                        : "border-[#1d2b25]/35 bg-transparent text-[#1d2b25] hover:border-[#0f7a55] hover:text-[#0f7a55]"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4 transition-transform duration-300"
                      style={{ transform: isExpanded ? "rotate(45deg)" : "rotate(0deg)" }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* The hover preview needs a mouse, so touch layouts show the artwork inline. */}
              {!isExpanded && (
                <TransitionLink
                  href={`/work/${slugify(project.name) || project.id}/`}
                  aria-label={`View ${project.name} case study`}
                  className="relative mt-4 block aspect-[16/10] overflow-hidden rounded-[20px] lg:hidden"
                >
                  <PlaceholderArtwork
                    photo={project.photo}
                    palette={project.palette}
                    alt=""
                    variant="project"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#f3f0ea] px-3.5 py-1.5 text-xs font-semibold text-[#1d2b25] md:hidden">
                    {project.category}
                  </span>
                </TransitionLink>
              )}

              {/* Detail panel opens cleanly when clicked */}
              {isExpanded && (
                <div
                  ref={detailRef}
                  className="mx-auto mt-6 mb-4 grid max-w-[1240px] grid-cols-1 items-center gap-8 border-t border-[#1d2b25]/15 pt-8 md:grid-cols-12"
                >
                  <div className="space-y-5 md:col-span-5">
                    <p className="text-[15px] leading-relaxed text-[#1d2b25] md:text-base">
                      {project.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-2xl border border-[#1d2b25]/15 bg-white/60 px-4 py-3"
                        >
                          <p className="font-headline text-3xl leading-none text-[#0f7a55]">
                            {metric.value}
                          </p>
                          <p className="mt-1 text-[11px] font-medium tracking-wider text-[#1d2b25]/70 uppercase">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <ul className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-[#1d2b25]/45 px-3.5 py-1 text-xs text-[#1d2b25]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-5 pt-1">
                      <TransitionLink
                        href={`/work/${slugify(project.name) || project.id}/`}
                        data-cursor="VIEW"
                        className="inline-flex items-center gap-2 font-headline text-xl tracking-wide text-[#0f7a55] underline underline-offset-4 transition-colors hover:text-[#1d2b25]"
                      >
                        VIEW CASE STUDY →
                      </TransitionLink>
                      <TransitionLink
                        href="/work/"
                        data-cursor="VIEW"
                        className="inline-flex items-center gap-2 font-headline text-lg tracking-wide text-[#1d2b25]/65 uppercase transition-colors hover:text-[#0f7a55]"
                      >
                        ALL WORK
                      </TransitionLink>
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <TransitionLink
                      href={`/work/${slugify(project.name) || project.id}/`}
                      data-cursor="VIEW"
                      className="group block overflow-hidden rounded-[24px] border border-[#1d2b25]/10"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                          <PlaceholderArtwork
                            photo={project.photo}
                            palette={project.palette}
                            label={project.name}
                            sublabel={project.accentLabel}
                            variant="project"
                          />
                        </div>
                      </div>
                    </TransitionLink>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
