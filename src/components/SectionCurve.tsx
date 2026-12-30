"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASE_LINEAR, prefersReducedMotion } from "@/lib/motion";
import { useNearViewport } from "./useNearViewport";

gsap.registerPlugin(ScrollTrigger);

const DOME =
  "absolute inset-x-0 -bottom-px origin-bottom rounded-[50%_50%_0_0/100%_100%_0_0]";

/** Cream to emerald: a pink dome, then a green one, both flattening on scroll. */
export function SectionCurve() {
  const ref = useRef<HTMLDivElement | null>(null);
  const near = useNearViewport(ref);

  useEffect(() => {
    if (!near || !ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const [pink, green] = Array.from(ref.current!.children);
      gsap
        .timeline({
          defaults: { ease: EASE_LINEAR, duration: 1 },
          scrollTrigger: {
            trigger: ref.current,
            start: "bottom 80%",
            end: "bottom 10%",
            scrub: true,
          },
        })
        .to(pink, { scaleY: 0.25 }, 0)
        .to(green, { scaleY: 0 }, 0);
    }, ref);
    return () => ctx.revert();
  }, [near]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-[min(11vw,150px)] bg-[#f3f0ea]"
    >
      <div className={`${DOME} h-full bg-[#ff9ec4]`} />
      <div className={`${DOME} h-[62%] bg-[#0f7a55]`} />
    </div>
  );
}
