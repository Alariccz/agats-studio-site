"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_BRAND } from "@/lib/content";
import { EASE_OUT, prefersReducedMotion } from "@/lib/motion";
import { TransitionLink } from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

export function AgatsHeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spiralBgRef = useRef<SVGSVGElement | null>(null);
  const spiralPathRef = useRef<SVGPathElement | null>(null);
  const orbitDotRef = useRef<SVGGElement | null>(null);
  const ctaWrapRef = useRef<HTMLSpanElement | null>(null);

  // Preloader-synced masked slide-up entrance + spiral draw (content stays visible by default)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = prefersReducedMotion();
    if (reduced) return;

    const maskEls = section.querySelectorAll<HTMLElement>("[data-hero-mask]");
    const fadeEls = section.querySelectorAll<HTMLElement>("[data-hero-fade]");
    const spiralPath = spiralPathRef.current;
    const ctx = gsap.context(() => {}, sectionRef);
    let hasPlayed = false;

    const playEntrance = () => {
      if (hasPlayed || !sectionRef.current) return;
      hasPlayed = true;

      ctx.add(() => {
        const tl = gsap.timeline();
        tl.fromTo(
          maskEls,
          { yPercent: 40, opacity: 0.15 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.07,
            ease: EASE_OUT,
            clearProps: "transform,opacity",
          },
          0
        ).fromTo(
          fadeEls,
          { y: 14, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.07,
            ease: EASE_OUT,
            clearProps: "transform,opacity",
          },
          0.12
        );

        if (spiralPath) {
          const totalLen = spiralPath.getTotalLength();
          tl.fromTo(
            spiralPath,
            { strokeDasharray: totalLen, strokeDashoffset: totalLen },
            {
              strokeDashoffset: 0,
              duration: 1.4,
              ease: "power3.out",
              onComplete: () => {
                gsap.set(spiralPath, { strokeDasharray: "none" });
              },
            },
            0.05
          );
        }
      });
    };

    const preloaderEl = document.querySelector<HTMLElement>(
      "[data-preloader='true']"
    );
    const isPreloaderHidden =
      !preloaderEl ||
      window.getComputedStyle(preloaderEl).display === "none";

    if (isPreloaderHidden) {
      playEntrance();
      return () => {
        ctx.revert();
      };
    }

    const onPreloaderDone = () => {
      playEntrance();
    };

    window.addEventListener("agats:preloader-done", onPreloaderDone);

    return () => {
      window.removeEventListener("agats:preloader-done", onPreloaderDone);
      ctx.revert();
    };
  }, []);

  // Gentle scroll-parallax depth & slow orbiting dot on background Asmat spiral
  useEffect(() => {
    const section = sectionRef.current;
    const spiral = spiralBgRef.current;
    const orbitDot = orbitDotRef.current;
    if (!section || !spiral || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(spiral, {
        yPercent: 14,
        rotation: 15,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      if (orbitDot) {
        gsap.to(orbitDot, {
          rotation: 360,
          duration: 24,
          repeat: -1,
          ease: "none",
          svgOrigin: "160 160",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Gentle pointer parallax on background spiral & magnetic pull on CTA pill
  useEffect(() => {
    const section = sectionRef.current;
    const spiral = spiralBgRef.current;
    const ctaWrap = ctaWrapRef.current;
    if (!section || prefersReducedMotion()) return;

    const isCoarse =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(hover: none)").matches;
    if (isCoarse) return;

    const spiralX = spiral
      ? gsap.quickTo(spiral, "x", { duration: 0.8, ease: "power3.out" })
      : null;
    const spiralY = spiral
      ? gsap.quickTo(spiral, "y", { duration: 0.8, ease: "power3.out" })
      : null;

    const onSectionMove = (e: PointerEvent) => {
      if (!spiralX || !spiralY) return;
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      spiralX(nx * 22);
      spiralY(ny * 22);
    };

    const onSectionLeave = () => {
      spiralX?.(0);
      spiralY?.(0);
    };

    section.addEventListener("pointermove", onSectionMove, { passive: true });
    section.addEventListener("pointerleave", onSectionLeave);

    let onCtaMove: ((e: PointerEvent) => void) | null = null;
    let onCtaLeave: (() => void) | null = null;

    if (ctaWrap) {
      const ctaX = gsap.quickTo(ctaWrap, "x", { duration: 0.35, ease: "power3.out" });
      const ctaY = gsap.quickTo(ctaWrap, "y", { duration: 0.35, ease: "power3.out" });

      onCtaMove = (e: PointerEvent) => {
        const rect = ctaWrap.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 16;
        ctaX(Math.max(-8, Math.min(8, dx)));
        ctaY(Math.max(-8, Math.min(8, dy)));
      };

      onCtaLeave = () => {
        ctaX(0);
        ctaY(0);
      };

      ctaWrap.addEventListener("pointermove", onCtaMove, { passive: true });
      ctaWrap.addEventListener("pointerleave", onCtaLeave);
    }

    return () => {
      section.removeEventListener("pointermove", onSectionMove);
      section.removeEventListener("pointerleave", onSectionLeave);
      if (ctaWrap && onCtaMove && onCtaLeave) {
        ctaWrap.removeEventListener("pointermove", onCtaMove);
        ctaWrap.removeEventListener("pointerleave", onCtaLeave);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-orange-section="true"
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-[#0f7a55] px-[var(--padding-x)] pt-[calc(var(--nav-height)+16px)] pb-6 text-[#f3f0ea]"
    >
      {/* Animated Asmat spiral emblem + slow orbiting pink accent in negative space */}
      <svg
        ref={spiralBgRef}
        viewBox="0 0 320 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-12 size-[260px] will-change-transform sm:size-[320px] md:top-6 md:right-4 md:size-[460px] lg:size-[540px]"
      >
        <path
          ref={spiralPathRef}
          d="M170 165 A22 22 0 0 0 126 165 A44 44 0 0 0 214 165 A66 66 0 0 0 82 165 A88 88 0 0 0 258 165 A110 110 0 0 0 38 165"
          stroke="#f3f0ea"
          strokeOpacity="0.13"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <g ref={orbitDotRef}>
          <circle cx="160" cy="36" r="5" fill="#ff9ec4" fillOpacity="0.85" />
        </g>
      </svg>

      {/* Top Quiet Origin Rail */}
      <div
        data-hero-fade=""
        className="relative z-10 flex items-start justify-between gap-4 text-xs leading-tight font-medium text-[#f3f0ea]/85 md:text-sm"
      >
        <div>
          <p>{SITE_BRAND.taglineLine1}</p>
          <p>{SITE_BRAND.taglineLine2}</p>
        </div>
        <p className="hidden tracking-wide text-[#f3f0ea]/75 sm:block">
          {SITE_BRAND.phonetic}
        </p>
      </div>

      {/* Bottom Balanced Editorial Split */}
      <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <h1 className="display-type flex flex-col text-[clamp(3.35rem,15.5vw,6.25rem)]! text-[#f3f0ea] md:text-[120px]! xl:text-[170px]!">
          <span className="overflow-hidden">
            <span data-hero-mask="" className="block">
              DESIGN &amp;
            </span>
          </span>
          <span className="overflow-hidden">
            <span data-hero-mask="" className="block">
              <span className="text-[#ff9ec4]">MOTION</span> FOR
            </span>
          </span>
          <span className="overflow-hidden">
            <span data-hero-mask="" className="block">
              BOLD BRANDS.
            </span>
          </span>
        </h1>

        <div
          data-hero-fade=""
          className="flex max-w-[320px] flex-col items-start gap-5 lg:pb-2"
        >
          <p className="text-sm leading-relaxed text-[#f3f0ea]/88 md:text-[15px]">
            Strategy, identity, and kinetic web craft—built in Indonesia to
            connect brands with people.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span ref={ctaWrapRef} className="inline-flex will-change-transform">
              <TransitionLink
                href="/contact/"
                data-cursor="TALK"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#ff9ec4] px-6 py-3 font-headline text-xl tracking-wider text-[#1d2b25] uppercase transition-colors duration-200 hover:bg-[#f3f0ea]"
              >
                <span>START A PROJECT</span>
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
            </span>

            <TransitionLink
              href="/work/"
              data-cursor="WORK"
              className="font-headline text-xl tracking-wider text-[#f3f0ea] uppercase underline underline-offset-6 transition-colors hover:text-[#ff9ec4]"
            >
              VIEW WORK
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
