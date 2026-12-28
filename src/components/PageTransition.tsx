"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";
import { NAV_LINKS, SITE_BRAND } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

interface TransitionContextValue {
  navigateTo: (href: string) => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateTo: () => {},
  isTransitioning: false,
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

type TransitionPhase = "idle" | "covering" | "waiting" | "revealing";

function normalizePath(p: string): string {
  const base = (p || "/").split(/[?#]/)[0] || "/";
  return base.replace(/\/+$/, "") || "/";
}

function getPageContent(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  return document.querySelector<HTMLElement>("[data-page-content='true']");
}

/** Scroll position for the URL hash, or the top. Offsets ignore the page's transition transform. */
function getHashTop(): number {
  const target = document.getElementById(window.location.hash.slice(1));
  if (!target) return 0;
  let top = -(parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
  for (let el: HTMLElement | null = target; el; el = el.offsetParent as HTMLElement | null) {
    top += el.offsetTop;
  }
  return Math.max(0, top);
}

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const positions = useRef(new Map<string, number>());
  const historyTarget = useRef<number | null>(null);
  const activeUrl = useRef("");
  useEffect(() => {
    activeUrl.current = location.href;
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const onPop = () => {
      positions.current.set(activeUrl.current, window.scrollY);
      activeUrl.current = location.href;
      historyTarget.current = positions.current.get(location.href) ?? 0;
    };
    window.addEventListener("popstate", onPop);
    return () => {
      history.scrollRestoration = previous;
      window.removeEventListener("popstate", onPop);
    };
  }, []);
  const pinkPanelRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const phaseRef = useRef<TransitionPhase>("idle");
  const targetPathRef = useRef<string | null>(null);
  const coverCompletedAtRef = useRef<number>(0);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const rafIdsRef = useRef<number[]>([]);

  const clearScheduled = useCallback(() => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (rafIdsRef.current.length > 0) {
      for (const id of rafIdsRef.current) {
        window.cancelAnimationFrame(id);
      }
      rafIdsRef.current = [];
    }
  }, []);

  const runReveal = useCallback(() => {
    if (!panelRef.current) return;

    clearScheduled();
    activeTlRef.current?.kill();
    phaseRef.current = "revealing";

    const lineEls = [line1Ref.current, line2Ref.current].filter(
      Boolean
    ) as HTMLSpanElement[];
    const mainEl = getPageContent();

    const tl = gsap.timeline();
    activeTlRef.current = tl;

    if (lineEls.length > 0) {
      tl.to(
        lineEls,
        {
          yPercent: -115,
          opacity: 0,
          duration: 0.28,
          stagger: 0.04,
          ease: "power2.inOut",
        },
        0
      );
    }

    tl.to(
      panelRef.current,
      {
        yPercent: -100,
        duration: 0.56,
        ease: "power3.inOut",
      },
      0.1
    );

    if (pinkPanelRef.current) {
      tl.to(
        pinkPanelRef.current,
        {
          yPercent: -100,
          duration: 0.56,
          ease: "power3.inOut",
        },
        0.16
      );
    }

    if (mainEl) {
      tl.to(
        mainEl,
        {
          y: 0,
          opacity: 1,
          duration: 0.56,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.2
      );
    }

    tl.eventCallback("onComplete", () => {
      if (panelRef.current) {
        gsap.set(panelRef.current, {
          x: 0,
          y: 0,
          yPercent: 100,
          autoAlpha: 0,
          pointerEvents: "none",
        });
      }
      if (pinkPanelRef.current) {
        gsap.set(pinkPanelRef.current, {
          x: 0,
          y: 0,
          yPercent: 100,
          autoAlpha: 0,
          pointerEvents: "none",
        });
      }
      const settledMain = getPageContent();
      if (settledMain) {
        gsap.set(settledMain, { clearProps: "transform,opacity" });
      }
      phaseRef.current = "idle";
      targetPathRef.current = null;
      setIsTransitioning(false);

      const id = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      rafIdsRef.current.push(id);
    });
  }, [clearScheduled]);

  // Warm up primary navigation routes after mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const link of NAV_LINKS) {
        router.prefetch(link.href);
      }
    }, 500);
    return () => window.clearTimeout(timer);
  }, [router]);

  // Cleanup active timers, rAFs, timelines, and main transforms on unmount
  useEffect(() => {
    return () => {
      clearScheduled();
      activeTlRef.current?.kill();
      const mainEl = getPageContent();
      if (mainEl) {
        gsap.set(mainEl, { clearProps: "transform,opacity" });
      }
    };
  }, [clearScheduled]);

  const navigateTo = useCallback(
    (href: string) => {
      const normalizedTarget = normalizePath(href);
      const normalizedCurrent = normalizePath(pathname || "/");

      if (normalizedTarget === normalizedCurrent) {
        window.dispatchEvent(new CustomEvent("agats:scroll-top"));
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (
        phaseRef.current !== "idle" &&
        targetPathRef.current === normalizedTarget
      ) {
        return;
      }

      positions.current.set(location.href, window.scrollY);
      historyTarget.current = null;
      if (prefersReducedMotion() || !panelRef.current) {
        router.push(href);
        return;
      }

      router.prefetch(href);
      clearScheduled();
      activeTlRef.current?.kill();

      targetPathRef.current = normalizedTarget;
      setIsTransitioning(true);

      const wasIdle = phaseRef.current === "idle";
      phaseRef.current = "covering";

      const lineEls = [line1Ref.current, line2Ref.current].filter(
        Boolean
      ) as HTMLSpanElement[];
      const mainEl = getPageContent();

      const tl = gsap.timeline();
      activeTlRef.current = tl;

      if (wasIdle) {
        if (pinkPanelRef.current) {
          tl.set(pinkPanelRef.current, {
            x: 0,
            y: 0,
            yPercent: 100,
            autoAlpha: 1,
            pointerEvents: "auto",
          });
        }
        tl.set(panelRef.current, {
          x: 0,
          y: 0,
          yPercent: 100,
          autoAlpha: 1,
          pointerEvents: "auto",
        });
        if (lineEls.length > 0) {
          tl.set(lineEls, { x: 0, y: 0, yPercent: 115, opacity: 0 });
        }
      } else {
        if (pinkPanelRef.current) {
          tl.set(pinkPanelRef.current, {
            x: 0,
            y: 0,
            autoAlpha: 1,
            pointerEvents: "auto",
          });
        }
        tl.set(panelRef.current, {
          x: 0,
          y: 0,
          autoAlpha: 1,
          pointerEvents: "auto",
        });
      }

      if (pinkPanelRef.current) {
        tl.to(
          pinkPanelRef.current,
          {
            yPercent: 0,
            duration: 0.5,
            ease: "power3.inOut",
          },
          0
        );
      }

      if (mainEl) {
        tl.to(
          mainEl,
          {
            y: -20,
            opacity: 0.78,
            duration: 0.44,
            ease: "power2.inOut",
          },
          0
        );
      }

      tl.to(
        panelRef.current,
        {
          yPercent: 0,
          duration: 0.54,
          ease: "power3.inOut",
        },
        0.06
      );

      if (lineEls.length > 0) {
        tl.to(
          lineEls,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.06,
            ease: "power3.out",
          },
          0.24
        );
      }

      tl.add(() => {
        phaseRef.current = "waiting";
        coverCompletedAtRef.current = performance.now();
        router.push(href, { scroll: false });
        fallbackTimerRef.current = window.setTimeout(() => {
          if (phaseRef.current === "waiting") {
            window.dispatchEvent(new CustomEvent("agats:scroll-reset"));
            window.scrollTo(0, 0);
            ScrollTrigger.refresh();
            runReveal();
          }
        }, 3500);
      });
    },
    [pathname, router, clearScheduled, runReveal]
  );

  // Sync reveal with Next.js pathname update & handle browser back/forward
  useEffect(() => {
    const current = normalizePath(pathname || "/");
    activeUrl.current = location.href;

    if (phaseRef.current === "waiting") {
      if (targetPathRef.current === null || current === targetPathRef.current) {
        if (fallbackTimerRef.current !== null) {
          window.clearTimeout(fallbackTimerRef.current);
          fallbackTimerRef.current = null;
        }
        const elapsed = performance.now() - coverCompletedAtRef.current;
        const holdMs = Math.max(0, 180 - elapsed);

        revealTimerRef.current = window.setTimeout(() => {
          revealTimerRef.current = null;
          const id1 = window.requestAnimationFrame(() => {
            const top = getHashTop();
            window.dispatchEvent(new CustomEvent("agats:scroll-reset", { detail: top }));
            window.scrollTo(0, top);
            const mainEl = getPageContent();
            if (mainEl) {
              gsap.set(mainEl, { y: 32, opacity: 0.6 });
            }
            ScrollTrigger.refresh();
            const id2 = window.requestAnimationFrame(() => {
              runReveal();
            });
            rafIdsRef.current.push(id2);
          });
          rafIdsRef.current.push(id1);
        }, holdMs);
      }
    } else if (phaseRef.current === "idle") {
      const saved = historyTarget.current;
      historyTarget.current = null;
      const id = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        const top = saved ?? getHashTop();
        window.dispatchEvent(new CustomEvent("agats:scroll-reset", { detail: top }));
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [pathname, runReveal]);

  return (
    <TransitionContext.Provider value={{ navigateTo, isTransitioning }}>
      {children}
      <div
        ref={pinkPanelRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-0 z-[79] bg-[#ff9ec4] opacity-0 will-change-transform"
      />
      <div
        ref={panelRef}
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-0 z-[80] flex items-center justify-center bg-[#0f7a55] opacity-0 shadow-[0_-24px_60px_rgba(29,43,37,0.28)] will-change-transform"
      >
        <div className="px-6 text-center text-[#f3f0ea]">
          <p className="display-type text-[clamp(2.5rem,10vw,5.5rem)]! leading-[0.9]! md:text-[96px]! xl:text-[132px]!">
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="block will-change-transform">
                {SITE_BRAND.transitionLine1}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span ref={line2Ref} className="block will-change-transform">
                {SITE_BRAND.transitionLine2}
              </span>
            </span>
          </p>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

interface TransitionLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
}

export function TransitionLink({
  href,
  onClick,
  onMouseEnter,
  onFocus,
  children,
  ...rest
}: TransitionLinkProps) {
  const { navigateTo } = usePageTransition();
  const router = useRouter();
  const isInternal = !href.startsWith("http") && !href.startsWith("#");

  const prefetchHref = () => {
    if (isInternal) {
      router.prefetch(href);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !isInternal) {
      return;
    }
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      onMouseEnter={(e) => {
        prefetchHref();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        prefetchHref();
        onFocus?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
