"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      document.documentElement.classList.add("light-motion");
      ScrollTrigger.refresh();
      const reset = (event: Event) => window.scrollTo(0, (event as CustomEvent<number>).detail ?? 0);
      window.addEventListener("agats:scroll-top", reset);
      window.addEventListener("agats:scroll-reset", reset);
      return () => {
        document.documentElement.classList.remove("light-motion");
        window.removeEventListener("agats:scroll-top", reset);
        window.removeEventListener("agats:scroll-reset", reset);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    const handleScrollReset = (event: Event) => {
      const top = (event as CustomEvent<number>).detail ?? 0;
      lenis.resize();
      lenis.scrollTo(top, { immediate: true, force: true });
    };

    const handleScrollTop = () => {
      lenis.scrollTo(0);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    window.addEventListener("agats:scroll-reset", handleScrollReset);
    window.addEventListener("agats:scroll-top", handleScrollTop);

    return () => {
      window.removeEventListener("agats:scroll-reset", handleScrollReset);
      window.removeEventListener("agats:scroll-top", handleScrollTop);
      gsap.ticker.remove(raf);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
