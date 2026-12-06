"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import {
  DUR,
  EASE_HEADER,
  EASE_OUT,
  STAGGER,
  prefersReducedMotion,
} from "@/lib/motion";
import { NAV_LINKS, SITE_BRAND } from "@/lib/content";
import { StudioWordmark } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";

type HeaderSurface = "emerald" | "pink" | "cream";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [surface, setSurface] = useState<HeaderSurface>(isHome ? "emerald" : "cream");
  const headerRef = useRef<HTMLElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const linksWrapRef = useRef<HTMLUListElement | null>(null);
  const openScrollYRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);
  const instantCloseRef = useRef(false);

  // Hide header on scroll-down / inside orange sections, show on scroll-up (0.4s, power2.out)
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const detectSurface = (): HeaderSurface => {
      if (typeof document.elementsFromPoint === "function") {
        const els = document.elementsFromPoint(12, 34);
        for (const el of els) {
          if (
            el.closest("header") ||
            el.closest("#fullscreen-navigation") ||
            el.closest("[data-preloader='true']") ||
            el.closest("[aria-hidden='true']")
          ) {
            continue;
          }
          const bg = window.getComputedStyle(el).backgroundColor;
          const match = bg.match(
            /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/
          );
          if (!match) continue;
          const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
          if (alpha <= 0.1) continue;

          const r = Number(match[1]);
          const g = Number(match[2]);
          const b = Number(match[3]);
          if (
            (r === 15 && g === 122 && b === 85) ||
            (r === 29 && g === 43 && b === 37)
          ) {
            return "emerald";
          }
          if (r === 255 && g === 158 && b === 196) {
            return "pink";
          }
          return "cream";
        }
      }
      return isHome && window.scrollY <= 40 ? "emerald" : "cream";
    };

    const isInsideOrangeSection = () => {
      const headerMidY = 34;
      const orangeSections = document.querySelectorAll<HTMLElement>(
        "[data-orange-section='true']"
      );
      for (const el of orangeSections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= headerMidY && rect.bottom >= headerMidY) {
          return true;
        }
      }
      return false;
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      setScrolled(currentY > 140);
      setSurface(detectSurface());

      if (menuOpen && Math.abs(currentY - openScrollYRef.current) > 120) {
        setMenuOpen(false);
      }

      if (menuOpen || currentY <= 40) {
        setHidden(false);
      } else if (delta > 4) {
        // Scrolling down: hide header cleanly
        setHidden(true);
      } else if (delta < -4) {
        // Scrolling up: reveal header
        setHidden(false);
      } else if (isInsideOrangeSection() && currentY > 120) {
        setHidden(true);
      }

      lastScrollYRef.current = currentY;
    };

    onScroll();
    const rafId = window.requestAnimationFrame(() => {
      setSurface(detectSurface());
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [menuOpen, isHome, pathname]);

  // Animate header visibility with measured timing (0.4s, power2.out)
  useEffect(() => {
    if (!headerRef.current) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.to(headerRef.current, {
        yPercent: reduced ? 0 : hidden && !menuOpen ? -100 : 0,
        opacity: hidden && !menuOpen ? 0 : 1,
        duration: DUR.headerToggle,
        ease: EASE_HEADER,
      });
    }, headerRef);
    return () => ctx.revert();
  }, [hidden, menuOpen]);

  useEffect(() => {
    instantCloseRef.current = true;
    if (overlayRef.current) {
      gsap.set(overlayRef.current, { opacity: 0, display: "none" });
    }
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!overlayRef.current) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const linkEls = linksWrapRef.current?.querySelectorAll("[data-menu-item]");
      if (menuOpen) {
        instantCloseRef.current = false;
        gsap.set(overlayRef.current, { display: "flex" });
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: DUR.fast, ease: EASE_OUT }
        );
        if (linkEls && linkEls.length > 0) {
          gsap.fromTo(
            linkEls,
            reduced ? { opacity: 0 } : { y: "100%", opacity: 0 },
            {
              y: "0%",
              opacity: 1,
              duration: DUR.menu,
              stagger: STAGGER.menu,
              ease: EASE_OUT,
            }
          );
        }
      } else if (instantCloseRef.current) {
        instantCloseRef.current = false;
        gsap.set(overlayRef.current, { opacity: 0, display: "none" });
      } else {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: DUR.fast * 0.65,
          ease: EASE_OUT,
          onComplete: () => {
            if (overlayRef.current) {
              gsap.set(overlayRef.current, { display: "none" });
            }
          },
        });
      }
    });

    return () => ctx.revert();
  }, [menuOpen]);

  const handleToggle = () => {
    if (!menuOpen) {
      setHoveredHref(null);
      openScrollYRef.current = window.scrollY;
      setHidden(false);
    } else {
      setHoveredHref(null);
    }
    setMenuOpen((prev) => !prev);
  };

  const navThemeClass = menuOpen
    ? "bg-transparent text-[#f3f0ea]"
    : surface === "emerald"
    ? isHome && !scrolled
      ? "bg-transparent text-[#f3f0ea]"
      : "bg-[#0f7a55]/92 text-[#f3f0ea] backdrop-blur-sm"
    : surface === "pink"
    ? "bg-[#ff9ec4]/92 text-[#0f7a55] backdrop-blur-sm"
    : "bg-[#f3f0ea]/95 text-[#1d2b25] backdrop-blur-sm";

  const borderThemeClass = menuOpen
    ? "border-transparent"
    : surface === "emerald"
    ? "border-[#f3f0ea]/35"
    : surface === "pink"
    ? "border-[#0f7a55]/25"
    : "border-[#1d2b25]/20";

  const wordmarkAccent =
    menuOpen || surface === "emerald"
      ? "#ff9ec4"
      : surface === "pink"
      ? "#1d2b25"
      : "#0f7a55";

  const buttonThemeClass = menuOpen
    ? "border-[#ff9ec4] bg-[#f3f0ea] text-[#1d2b25]"
    : surface === "emerald"
    ? "border-transparent bg-[#f3f0ea] text-[#1d2b25] hover:bg-[#ff9ec4]"
    : surface === "pink"
    ? "border-transparent bg-[#0f7a55] text-[#f3f0ea] hover:bg-[#1d2b25]"
    : "border-transparent bg-[#1d2b25] text-[#f3f0ea] hover:bg-[#0f7a55]";

  return (
    <>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 will-change-transform">
        <nav
          aria-label="Main Navigation"
          className={`h-[var(--nav-height)] w-full transition-colors duration-300 ${navThemeClass}`}
        >
          <div
            className={`flex h-full w-full items-center justify-between border-b px-[var(--padding-x)] py-4 transition-colors duration-300 ${borderThemeClass}`}
          >
            <div className="w-full max-w-[152px] shrink-0">
              <TransitionLink
                href="/"
                aria-label={SITE_BRAND.name}
                onClick={() => {
                  if ((pathname || "/").replace(/\/+$/, "") === "") {
                    setMenuOpen(false);
                  }
                }}
                className="inline-block transition-opacity hover:opacity-80"
              >
                <StudioWordmark
                  className="h-6 w-auto md:h-7"
                  accent={wordmarkAccent}
                />
              </TransitionLink>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Toggle menu"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-controls="fullscreen-navigation"
                onClick={handleToggle}
                data-cursor={menuOpen ? "CLOSE" : "MENU"}
                className={`relative flex size-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${buttonThemeClass}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 transition-transform duration-300"
                  style={{ transform: menuOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Full-screen navigation dialog: numbered editorial index + sibling dimming */}
      <div
        ref={overlayRef}
        id="fullscreen-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        onClick={(e) => {
          if (e.target === overlayRef.current) setMenuOpen(false);
        }}
        className="fixed inset-0 z-40 hidden flex-col justify-between overflow-y-auto bg-[#0f7a55] px-[var(--padding-x)] pt-[calc(var(--nav-height)+24px)] pb-6 text-[#f3f0ea]"
      >
        <div />

        <nav aria-label="Overlay Navigation" className="mx-auto w-full max-w-[1170px]">
          <ul
            ref={linksWrapRef}
            onMouseLeave={() => setHoveredHref(null)}
            className="flex flex-col items-start gap-1 md:gap-2"
          >
            {NAV_LINKS.map((item, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const isHovered = hoveredHref === item.href;
              const isDimmed = hoveredHref !== null && !isHovered;
              return (
                <li key={item.href} className="w-full overflow-hidden">
                  <div data-menu-item="">
                    <TransitionLink
                      href={item.href}
                      onClick={() => {
                        const cur = (pathname || "/").replace(/\/+$/, "") || "/";
                        const tgt = item.href.replace(/\/+$/, "") || "/";
                        if (cur === tgt) setMenuOpen(false);
                      }}
                      onMouseEnter={() => setHoveredHref(item.href)}
                      data-cursor="GO"
                      className={`inline-flex items-baseline gap-4 font-headline text-[44px] leading-[0.94] uppercase transition-all ease-out sm:text-[58px] md:gap-6 md:text-[104px] lg:text-[138px] ${
                        isHovered
                          ? "translate-x-3 text-[#ff9ec4]"
                          : "text-[#f3f0ea]"
                      } ${isDimmed ? "opacity-35" : "opacity-100"}`}
                      style={{ transitionDuration: `${DUR.navHover}s` }}
                    >
                      <span className="font-headline text-xl tracking-wider text-[#ff9ec4] tabular-nums md:text-3xl">
                        {num}
                      </span>
                      <span>{item.label}</span>
                    </TransitionLink>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mx-auto flex w-full max-w-[1170px] flex-wrap items-center justify-between gap-3 border-t border-[#f3f0ea]/20 pt-5 text-xs font-medium tracking-[0.12em] text-[#f3f0ea]/80 uppercase md:text-sm">
          <span>Yogyakarta, Indonesia — Working Worldwide</span>
          <a
            href="mailto:agatsstudio@gmail.com"
            className="text-[#ff9ec4] transition-colors hover:text-[#f3f0ea]"
          >
            agatsstudio@gmail.com
          </a>
        </div>
      </div>
    </>
  );
}
