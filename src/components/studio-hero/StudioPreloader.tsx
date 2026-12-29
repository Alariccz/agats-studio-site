"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LOGO_SPIRAL, LOGO_STEM } from "@/components/Icons";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const SESSION_KEY = "agats:preloader-seen";

// Runs while the HTML loads, so the page never shows before the intro covers it.
const COVER_SCRIPT = `try{if(!sessionStorage.getItem("${SESSION_KEY}"))document.querySelector("[data-preloader]").style.display="block"}catch(e){}`;

const MARK_CLASS =
  "absolute inset-0 m-auto h-auto w-[min(62vmin,560px)] overflow-visible";

const markStroke = {
  strokeWidth: 14,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** The logo draws itself, then lands on the logo in the header. */
export function StudioPreloader({
  onRevealComplete,
}: {
  onRevealComplete: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const markRef = useRef<SVGSVGElement | null>(null);
  const spiralRef = useRef<SVGPathElement | null>(null);
  const stemRef = useRef<SVGPathElement | null>(null);
  const dotRef = useRef<SVGCircleElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const fillMarkRef = useRef<SVGSVGElement | null>(null);

  const onRevealCompleteRef = useRef(onRevealComplete);
  onRevealCompleteRef.current = onRevealComplete;

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const mark = markRef.current;
    const spiral = spiralRef.current;
    const stem = stemRef.current;
    const dot = dotRef.current;
    const fill = fillRef.current;
    const fillMark = fillMarkRef.current;
    if (!overlay || !mark || !spiral || !stem || !dot || !fill || !fillMark) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        onRevealCompleteRef.current();
        return;
      }
    } catch {
      // Storage can be unavailable in private browsing.
    }

    // On a very slow load the CSS failsafe has already uncovered the page.
    if (getComputedStyle(overlay).visibility === "hidden") {
      onRevealCompleteRef.current();
      return;
    }

    overlay.style.display = "block";
    overlay.style.animation = "none";
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const reveal = () =>
      window.dispatchEvent(new CustomEvent("agats:preloader-done"));
    const finish = () => {
      onRevealCompleteRef.current();
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const ctx = gsap.context(() => {});

    /** Moves the big mark onto the header logo and uncovers the page. */
    const dock = () => {
      const headerMark = document.querySelector<SVGElement>("[data-logo-mark]");
      const letters = document.querySelector<SVGElement>("[data-logo-letters]");
      const target = headerMark?.getBoundingClientRect();
      const tl = gsap.timeline({ onComplete: finish });

      // The header can be scrolled away when the page opens on a deep link.
      if (!headerMark || !letters || !target || target.bottom <= 0) {
        tl.to(overlay, { opacity: 0, duration: 0.35, ease: "power2.out", onStart: reveal });
        return;
      }

      const onGreenHero = window.location.pathname === "/" && window.scrollY < 40;
      const mover = onGreenHero ? fillMark : mark;
      const drawn = mover.querySelector("g")!.getBoundingClientRect();
      const box = mover.getBoundingClientRect();
      const scale = target.width / drawn.width;
      const boxX = box.left + box.width / 2;
      const boxY = box.top + box.height / 2;
      const offsetX = drawn.left + drawn.width / 2 - boxX;
      const offsetY = drawn.top + drawn.height / 2 - boxY;
      const start = onGreenHero ? 0.42 : 0.1;
      const uncover = start + 0.2;

      if (onGreenHero) {
        const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 8;
        tl.set(fill, { visibility: "visible" }, 0)
          .fromTo(
            fill,
            { clipPath: "circle(0px at 50% 50%)" },
            { clipPath: `circle(${radius}px at 50% 50%)`, duration: 0.6, ease: "power3.inOut" },
            0
          )
          .set(mark, { opacity: 0 }, uncover)
          .set(overlay, { backgroundColor: "transparent" }, uncover)
          .to(fill, { backgroundColor: "rgba(15,122,85,0)", duration: 0.35, ease: "none" }, uncover);
      } else {
        tl.to(mark, { color: getComputedStyle(headerMark).color, duration: 0.5 }, start + 0.2)
          .to(overlay, { backgroundColor: "rgba(243,240,234,0)", duration: 0.4, ease: "none" }, uncover);
      }

      tl.set([headerMark, letters], { opacity: 0 }, 0)
        .call(reveal, [], uncover)
        .to(
          mover,
          {
            x: target.left + target.width / 2 - boxX - offsetX * scale,
            y: target.top + target.height / 2 - boxY - offsetY * scale,
            scale,
            transformOrigin: "50% 50%",
            duration: 0.75,
            ease: "expo.inOut",
          },
          start
        )
        .set(headerMark, { opacity: 1 }, start + 0.75)
        .set(mover, { opacity: 0 }, start + 0.75)
        .fromTo(
          letters,
          { x: -60, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: "expo.out", immediateRender: false },
          start + 0.66
        );
    };

    const draw = () => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // The shared site layout still keeps it dismissed during navigation.
      }

      if (prefersReducedMotion()) {
        gsap.set([spiral, stem], { opacity: 1 });
        gsap.set(dot, { opacity: 0 });
        gsap.to(overlay, {
          delay: 0.7,
          duration: 0.2,
          opacity: 0,
          onStart: reveal,
          onComplete: finish,
        });
        return;
      }

      // The dash is longer than the path, so its round cap stays hidden at the start.
      const trace = (path: SVGPathElement, duration: number, ease: string) => {
        const length = path.getTotalLength();
        const hidden = length + 20;
        const progress = { at: 0 };
        gsap.set(path, { opacity: 1, strokeDasharray: hidden, strokeDashoffset: hidden });
        return gsap.to(progress, {
          at: length,
          duration,
          ease,
          onUpdate: () => {
            const point = path.getPointAtLength(progress.at);
            path.style.strokeDashoffset = String(hidden - progress.at);
            dot.setAttribute("cx", String(point.x));
            dot.setAttribute("cy", String(point.y));
          },
        });
      };

      gsap
        .timeline()
        .add(trace(spiral, 0.95, "power2.inOut"), 0.1)
        .add(trace(stem, 0.28, "power3.out"), 1.05)
        .to(dot, { attr: { r: 0 }, duration: 0.18, ease: "power2.in" }, 1.28)
        .call(() => ctx.add(dock), [], 1.3);
    };

    // Two frames let hydration and smooth scrolling settle first.
    let frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(() => ctx.add(draw));
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, []);

  return (
    <>
      <div
        ref={overlayRef}
        data-preloader="true"
        aria-hidden="true"
        suppressHydrationWarning
        className="fixed inset-0 z-[100] overflow-hidden bg-[#f3f0ea] select-none"
        style={{ display: "none" }}
      >
        <svg
          ref={markRef}
          viewBox="40 40 140 132"
          fill="none"
          className={`${MARK_CLASS} text-[#0f7a55]`}
        >
          <g stroke="currentColor" {...markStroke}>
            <path ref={spiralRef} className="opacity-0" d={LOGO_SPIRAL} />
            <path ref={stemRef} className="opacity-0" d={LOGO_STEM} />
          </g>
          <circle ref={dotRef} cx="113" cy="100" r="7.5" fill="#ff9ec4" />
        </svg>

        <div ref={fillRef} className="invisible absolute inset-0 bg-[#0f7a55]">
          <svg
            ref={fillMarkRef}
            viewBox="40 40 140 132"
            fill="none"
            className={`${MARK_CLASS} text-[#f3f0ea]`}
          >
            <g stroke="currentColor" {...markStroke}>
              <path d={LOGO_SPIRAL} />
              <path d={LOGO_STEM} />
            </g>
          </svg>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: COVER_SCRIPT }} />
    </>
  );
}
