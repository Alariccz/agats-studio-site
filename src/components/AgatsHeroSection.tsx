"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_BRAND } from "@/lib/content";
import { EASE_OUT, prefersReducedMotion } from "@/lib/motion";
import { TransitionLink } from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

const SPIRAL =
  "M170 165 A22 22 0 0 0 126 165 A44 44 0 0 0 214 165 A66 66 0 0 0 82 165 A88 88 0 0 0 258 165 A110 110 0 0 0 38 165";
const DOT_RADIUS = 13;

export function AgatsHeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spiralBgRef = useRef<SVGSVGElement | null>(null);
  const spiralPathRef = useRef<SVGPathElement | null>(null);
  const trailRef = useRef<SVGPathElement | null>(null);
  const dotRef = useRef<SVGCircleElement | null>(null);
  const motionRef = useRef<HTMLSpanElement | null>(null);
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

    const playEntrance = (afterIntro = false) => {
      if (hasPlayed || !sectionRef.current) return;
      hasPlayed = true;

      ctx.add(() => {
        const tl = gsap.timeline();
        tl.fromTo(
          maskEls,
          afterIntro ? { yPercent: 105, opacity: 1 } : { yPercent: 40, opacity: 0.15 },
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
          { y: 14, opacity: afterIntro ? 0 : 0.2 },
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
      playEntrance(true);
    };

    window.addEventListener("agats:preloader-done", onPreloaderDone);

    return () => {
      window.removeEventListener("agats:preloader-done", onPreloaderDone);
      ctx.revert();
    };
  }, []);

  // Gentle scroll-parallax depth on the background Asmat spiral
  useEffect(() => {
    const section = sectionRef.current;
    const spiral = spiralBgRef.current;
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // The pink dot runs along the spiral with a lighter trail, and "MOTION" stretches letter by letter.
  useEffect(() => {
    const section = sectionRef.current;
    const trail = trailRef.current;
    const dot = dotRef.current;
    const letters = motionRef.current?.children;
    if (!section || !trail || !dot || !letters || prefersReducedMotion()) return;

    const length = trail.getTotalLength();
    const at = { tail: 0, head: 0 };

    // Which parts of the path run behind text. The dot fades there so the words stay readable.
    const STEPS = 160;
    let behindText: boolean[] = [];
    const measure = () => {
      const matrix = trail.getScreenCTM();
      if (!matrix) return;
      const reach = DOT_RADIUS * Math.hypot(matrix.a, matrix.b) + 6;
      const range = document.createRange();
      const words = document.querySelectorAll("[data-hero-mask], [data-hero-fade], header a, header button");
      const boxes = [...words].map((el) => {
        range.selectNodeContents(el);
        const text = range.getBoundingClientRect();
        // A headline line can be mid-entrance, so its height comes from the mask around it.
        const box = (el.hasAttribute("data-hero-mask") ? el.parentElement! : el).getBoundingClientRect();
        return { left: text.left, right: text.right, top: box.top, bottom: box.bottom };
      });
      behindText = Array.from({ length: STEPS + 1 }, (_, i) => {
        const { x, y } = trail.getPointAtLength((length * i) / STEPS).matrixTransform(matrix);
        return boxes.some(
          (b) =>
            Math.hypot(
              x - Math.max(b.left, Math.min(b.right, x)),
              y - Math.max(b.top, Math.min(b.bottom, y))
            ) < reach
        );
      });
    };

    const draw = () => {
      const visible = at.head - at.tail;
      trail.style.strokeDasharray = `${visible} ${length + 40}`;
      trail.style.strokeDashoffset = String(-at.tail);
      // A round cap would leave a spot behind when nothing is drawn.
      trail.style.opacity = visible < 0.5 ? "0" : "1";
      const point = trail.getPointAtLength(at.head);
      dot.setAttribute("cx", String(point.x));
      dot.setAttribute("cy", String(point.y));
      dot.style.opacity = behindText[Math.round((at.head / length) * STEPS)] ? "0.16" : "1";
    };

    const loops: gsap.core.Timeline[] = [];
    const ctx = gsap.context(() => {
      draw();
      loops.push(
        gsap
          .timeline({ repeat: -1, paused: true, onUpdate: draw })
          .to(at, { head: length, duration: 5.2, ease: "power1.inOut" }, 0)
          .to(at, { tail: length, duration: 4, ease: "power1.inOut" }, 3.2)
          .to(dot, { attr: { r: 0 }, duration: 0.3, ease: "power2.in" }, 7)
          .set(at, { tail: 0, head: 0 }, 7.35)
          .to(dot, { attr: { r: DOT_RADIUS }, duration: 0.35, ease: "back.out(2)" }, 7.4),
        gsap
          .timeline({ repeat: -1, repeatDelay: 3.6, paused: true })
          .to(letters, { scaleY: 1.14, duration: 0.26, ease: "power2.out", stagger: 0.055 }, 1.6)
          .to(letters, { scaleY: 1, duration: 0.6, ease: "elastic.out(1,0.45)", stagger: 0.055 }, 1.86)
      );
    }, sectionRef);

    const observer = new IntersectionObserver(([entry]) =>
      loops.forEach((loop) => (entry.isIntersecting ? loop.play() : loop.pause()))
    );
    observer.observe(section);
    const resize = new ResizeObserver(measure);
    resize.observe(section);
    document.fonts.ready.then(measure);

    return () => {
      observer.disconnect();
      resize.disconnect();
      ctx.revert();
      trail.removeAttribute("style");
      dot.removeAttribute("style");
    };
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
      {/* The Asmat spiral fills the hero. The wrapper places it, the svg inside moves. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[36%] left-[58%] aspect-square w-[max(150vw,92svh)] -translate-x-1/2 -translate-y-1/2 lg:top-1/2 lg:left-[69%] lg:w-[max(72vw,128svh)]"
      >
        <svg
          ref={spiralBgRef}
          viewBox="25 42 246 246"
          fill="none"
          strokeWidth="22"
          strokeLinecap="round"
          className="size-full overflow-visible will-change-transform"
        >
          <path ref={spiralPathRef} d={SPIRAL} stroke="#f3f0ea" strokeOpacity="0.06" />
          <path ref={trailRef} d={SPIRAL} stroke="#f3f0ea" strokeOpacity="0.1" />
          <circle ref={dotRef} cx="170" cy="165" r={DOT_RADIUS} fill="#ff9ec4" className="transition-opacity duration-300" />
        </svg>
      </div>

      {/* Top Quiet Origin Rail */}
      <div
        data-hero-fade=""
        className="relative z-10 flex items-start justify-end gap-4 text-xs leading-tight font-medium text-[#f3f0ea]/85 md:text-sm"
      >
        <p className="hidden tracking-wide text-[#f3f0ea]/75 sm:block">
          {SITE_BRAND.phonetic}
        </p>
      </div>

      {/* Bottom Balanced Editorial Split */}
      <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <h1
          aria-label="Design & motion for bold brands."
          className="display-type flex flex-col whitespace-nowrap text-[max(3.35rem,min(20.4vw,15svh))]! text-[#f3f0ea] lg:text-[clamp(120px,min(12.45vw,22.2svh),260px)]!"
        >
          <span className="overflow-hidden">
            <span data-hero-mask="" className="block">
              DESIGN &amp;
            </span>
          </span>
          {/* The extra room on top keeps the stretching letters inside the mask. */}
          <span className="-mt-[0.1em] overflow-hidden pt-[0.1em]">
            <span data-hero-mask="" className="block">
              <span ref={motionRef} className="text-[#ff9ec4]">
                {[..."MOTION"].map((letter, i) => (
                  <span key={i} className="inline-block origin-bottom">
                    {letter}
                  </span>
                ))}
              </span>{" "}
              FOR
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

          <div className="flex items-center gap-4 whitespace-nowrap">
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
