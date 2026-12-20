"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AsteriskIcon, ScallopedBlobShape } from "@/components/Icons";
import { SITE_BRAND } from "@/lib/content";
import { EASE_PINWHEEL_IN, prefersReducedMotion } from "@/lib/motion";
import { AgatsSquircleMark } from "./AgatsSquircleMark";
import {
  AGATS_EMERALD,
  AGATS_FOREST,
  LOGO_VIEWBOX,
  SQUIRCLE_RECT,
} from "./logoGeometry";

gsap.registerPlugin(ScrollTrigger);

// Fixed ID: SiteShell renders one preloader, and useId can differ between server and client.
const GOO_FILTER_ID = "agats-goo";

interface StudioPreloaderProps {
  runId?: number;
  onRevealComplete: () => void;
}

export function StudioPreloader({
  runId = 0,
  onRevealComplete,
}: StudioPreloaderProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const lockupRef = useRef<HTMLDivElement | null>(null);
  const scallopRef = useRef<HTMLDivElement | null>(null);
  const gooSvgRef = useRef<SVGSVGElement | null>(null);
  const sharpIconRef = useRef<HTMLDivElement | null>(null);
  const spiralGroupRef = useRef<SVGGElement | null>(null);
  const spiralPathRef = useRef<SVGPathElement | null>(null);
  const stemPathRef = useRef<SVGPathElement | null>(null);
  const coreRectRef = useRef<SVGRectElement | null>(null);
  const centerBlobRef = useRef<SVGCircleElement | null>(null);
  const blobTopLeftRef = useRef<SVGCircleElement | null>(null);
  const blobTopRightRef = useRef<SVGCircleElement | null>(null);
  const blobBottomLeftRef = useRef<SVGCircleElement | null>(null);
  const blobBottomRightRef = useRef<SVGCircleElement | null>(null);
  const textMaskRef = useRef<HTMLDivElement | null>(null);
  const brandTextRef = useRef<HTMLDivElement | null>(null);
  const chromeTopRef = useRef<HTMLDivElement | null>(null);
  const chromeBottomLeftRef = useRef<HTMLDivElement | null>(null);
  const chromeBottomRightRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);

  const onRevealCompleteRef = useRef(onRevealComplete);
  onRevealCompleteRef.current = onRevealComplete;

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const lockup = lockupRef.current;
    const scallop = scallopRef.current;
    const textMask = textMaskRef.current;
    const brandText = brandTextRef.current;
    const spiralGroup = spiralGroupRef.current;
    const spiralPath = spiralPathRef.current;
    const stemPath = stemPathRef.current;
    const counterEl = counterRef.current;
    if (
      !overlay ||
      !lockup ||
      !scallop ||
      !textMask ||
      !brandText ||
      !spiralGroup ||
      !spiralPath ||
      !stemPath ||
      !counterEl
    ) {
      return;
    }

    const sessionKey = "agats:preloader-seen";
    try {
      if (sessionStorage.getItem(sessionKey)) {
        onRevealCompleteRef.current();
        return;
      }
    } catch {
      // Storage can be unavailable in private browsing.
    }
    overlay.style.display = "flex";
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;
    let ctx: gsap.Context | null = null;

    // Wait two frames so hydration + SmoothScrollProvider mount settle before t=0
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        if (cancelled) return;
        try {
          sessionStorage.setItem(sessionKey, "1");
        } catch {
          // The shared site layout still keeps it dismissed during navigation.
        }

        if (prefersReducedMotion()) {
          overlay.dataset.simple = "true";
          ctx = gsap.context(() => {
            gsap.to(overlay, {
              delay: 0.95,
              duration: 0.2,
              opacity: 0,
              onComplete: () => {
                window.dispatchEvent(new CustomEvent("agats:preloader-done"));
                onRevealCompleteRef.current();
              },
            });
          }, overlayRef);
          return;
        }

        ctx = gsap.context(() => {
          const computedGap =
            parseFloat(window.getComputedStyle(lockup).columnGap || "24") || 24;
          const shiftX = (textMask.offsetWidth + computedGap) / 2;

          const spiralLen = spiralPath.getTotalLength() + 4;
          const stemLen = stemPath.getTotalLength() + 4;
          const chromeEls = [
            chromeTopRef.current,
            chromeBottomLeftRef.current,
            chromeBottomRightRef.current,
          ];
          const counterProxy = { value: 0 };
          counterEl.textContent = "00%";

          gsap.set(overlay, {
            display: "flex",
            pointerEvents: "auto",
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
          });
          gsap.set(chromeEls, {
            opacity: 0,
            y: 8,
          });
          gsap.set(lockup, {
            x: shiftX,
            scale: 0.92,
            opacity: 0,
            transformOrigin: "50% 50%",
          });
          gsap.set(scallop, {
            opacity: 0,
            scale: 0.4,
            rotation: -25,
            transformOrigin: "50% 50%",
          });
          gsap.set(brandText, {
            xPercent: -110,
            opacity: 1,
          });
          gsap.set(gooSvgRef.current, {
            opacity: 1,
          });
          gsap.set(sharpIconRef.current, {
            opacity: 0,
            scale: 1,
          });
          gsap.set(spiralGroup, { opacity: 0 });
          gsap.set(spiralPath, {
            strokeDasharray: spiralLen,
            strokeDashoffset: spiralLen,
          });
          gsap.set(stemPath, {
            strokeDasharray: stemLen,
            strokeDashoffset: stemLen,
          });

          // Pure GPU-transform positioning for gooey droplets (zero attr reflows)
          gsap.set(coreRectRef.current, {
            scale: 0.22,
            svgOrigin: "60 60",
          });
          gsap.set(centerBlobRef.current, {
            scale: 0.72,
            svgOrigin: "60 60",
          });
          gsap.set(blobTopLeftRef.current, {
            x: -34,
            y: -32,
            scale: 0.62,
            svgOrigin: "60 60",
          });
          gsap.set(blobTopRightRef.current, {
            x: 34,
            y: -32,
            scale: 0.62,
            svgOrigin: "60 60",
          });
          gsap.set(blobBottomLeftRef.current, {
            x: -32,
            y: 34,
            scale: 0.62,
            svgOrigin: "60 60",
          });
          gsap.set(blobBottomRightRef.current, {
            x: 32,
            y: 34,
            scale: 0.62,
            svgOrigin: "60 60",
          });

          const tl = gsap.timeline();

          // ================================================================
          // PHASE 1 (0.0s – 2.2s): Emerald Gooey Morph + Spiral + Pink Seal
          // ================================================================
          tl.to(
            chromeEls,
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.05,
              ease: "power3.out",
            },
            0.05
          )
            .to(
              counterProxy,
              {
                value: 100,
                duration: 3.1,
                ease: "power2.inOut",
                onUpdate: () => {
                  counterEl.textContent = `${String(
                    Math.round(counterProxy.value)
                  ).padStart(2, "0")}%`;
                },
              },
              0
            )
            .to(
              lockup,
              {
                opacity: 1,
                scale: 1,
                duration: 0.32,
                ease: "power2.out",
              },
              0
            )
            .to(
              blobTopLeftRef.current,
              {
                x: -24,
                y: -24,
                scale: 1.05,
                duration: 1.3,
                ease: "power3.inOut",
              },
              0.05
            )
            .to(
              blobTopRightRef.current,
              {
                x: 24,
                y: -24,
                scale: 1.05,
                duration: 1.3,
                ease: "power3.inOut",
              },
              0.08
            )
            .to(
              blobBottomLeftRef.current,
              {
                x: -24,
                y: 24,
                scale: 1.05,
                duration: 1.3,
                ease: "power3.inOut",
              },
              0.1
            )
            .to(
              blobBottomRightRef.current,
              {
                x: 24,
                y: 24,
                scale: 1.05,
                duration: 1.3,
                ease: "power3.inOut",
              },
              0.06
            )
            .to(
              centerBlobRef.current,
              {
                scale: 1.25,
                duration: 1.15,
                ease: "power2.inOut",
              },
              0.08
            )
            .to(
              coreRectRef.current,
              {
                scale: 1,
                duration: 1.2,
                ease: "power3.inOut",
              },
              0.15
            )
            // Seamless 1:1 squircle crossfade
            .to(
              sharpIconRef.current,
              {
                opacity: 1,
                duration: 0.38,
                ease: "power2.out",
              },
              1.22
            )
            .to(
              gooSvgRef.current,
              {
                opacity: 0,
                duration: 0.35,
                ease: "power2.out",
              },
              1.26
            )
            // Draw Asmat spiral "a" inside the crisp emerald squircle
            .to(
              spiralGroup,
              {
                opacity: 1,
                duration: 0.12,
                ease: "none",
              },
              1.32
            )
            .to(
              spiralPath,
              {
                strokeDashoffset: 0,
                duration: 0.58,
                ease: "power2.out",
              },
              1.32
            )
            .to(
              stemPath,
              {
                strokeDashoffset: 0,
                duration: 0.3,
                ease: "power2.out",
              },
              1.62
            )
            // Pop Agats signature Pink scalloped seal behind the squircle
            .to(
              scallop,
              {
                opacity: 1,
                scale: 1,
                rotation: 0,
                duration: 0.55,
                ease: EASE_PINWHEEL_IN,
              },
              1.55
            )
            .to(
              scallop,
              {
                rotation: "+=35",
                duration: 1.3,
                ease: "power1.inOut",
              },
              2.1
            )

            // ================================================================
            // PHASE 2 (2.2s – 3.4s): Logo Split & Masked "agats." Reveal
            // ================================================================
            .to(
              lockup,
              {
                x: 0,
                duration: 0.92,
                ease: "expo.out",
              },
              2.2
            )
            .to(
              brandText,
              {
                xPercent: 0,
                duration: 0.85,
                ease: "expo.out",
              },
              2.3
            )

            // ================================================================
            // PHASE 3 (3.4s – 4.2s): Collapse & Warm Cream Curtain Wipe
            // ================================================================
            .to(
              chromeEls,
              {
                opacity: 0,
                y: -8,
                duration: 0.25,
                ease: "power2.in",
              },
              3.35
            )
            .to(
              lockup,
              {
                scale: 0,
                opacity: 0,
                duration: 0.36,
                ease: "power4.in",
              },
              3.4
            )
            .call(
              () => {
                window.dispatchEvent(new CustomEvent("agats:preloader-done"));
              },
              [],
              3.95
            )
            .to(
              overlay,
              {
                clipPath: "inset(0% 0% 100% 0%)",
                duration: 0.44,
                ease: "power4.inOut",
                onComplete: () => {
                  gsap.set(overlay, {
                    display: "none",
                    pointerEvents: "none",
                  });
                  document.body.style.overflow = prevOverflow;
                  window.requestAnimationFrame(() => {
                    ScrollTrigger.refresh();
                  });
                  onRevealCompleteRef.current();
                },
              },
              3.76
            );
          tl.duration(1.25);
        }, overlayRef);
      });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      document.body.style.overflow = prevOverflow;
      ctx?.revert();
    };
  }, [runId]);

  const topTagline = SITE_BRAND.taglineLine1.replace(/,$/, "");

  return (
    <div
      ref={overlayRef}
      data-preloader="true"
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#f3f0ea] text-[#1d2b25] select-none"
      style={{ display: "none", clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <span className="simple-intro font-headline text-6xl uppercase">{SITE_BRAND.name}</span>
      {/* Top-Left Agats Editorial Header Tag */}
      <div
        ref={chromeTopRef}
        className="pointer-events-none absolute top-0 left-0 flex items-center gap-1.5 p-[var(--padding-x)]"
        style={{ opacity: 0 }}
      >
        <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
        <span className="h3-type text-[#1d2b25]">{topTagline}</span>
      </div>

      {/* Bottom-Left Phonetic Label */}
      <div
        ref={chromeBottomLeftRef}
        className="pointer-events-none absolute bottom-0 left-0 p-[var(--padding-x)]"
        style={{ opacity: 0 }}
      >
        <p className="font-body text-xs font-medium tracking-wide text-[#1d2b25]/70 md:text-sm">
          {SITE_BRAND.phonetic}
        </p>
      </div>

      {/* Bottom-Right Bebas Neue Progress Counter */}
      <div
        ref={chromeBottomRightRef}
        className="pointer-events-none absolute right-0 bottom-0 p-[var(--padding-x)]"
        style={{ opacity: 0 }}
      >
        <span
          ref={counterRef}
          className="font-headline text-5xl leading-none text-[#0f7a55] tabular-nums md:text-7xl"
        >
          00%
        </span>
      </div>

      {/* Center Lockup: Pink Scallop + Emerald Spiral Squircle + "agats." */}
      <div
        ref={lockupRef}
        className="flex items-center gap-4 px-6 will-change-transform sm:gap-6 md:gap-7"
        style={{ opacity: 0 }}
      >
        <div className="relative flex size-16 shrink-0 items-center justify-center sm:size-20 md:size-[92px]">
          {/* Flat Agats Pink scalloped seal behind the squircle */}
          <div
            ref={scallopRef}
            className="pointer-events-none absolute -inset-3.5 text-[#ff9ec4] opacity-0"
          >
            <ScallopedBlobShape className="size-full" />
          </div>

          {/* Liquid / Gooey SVG morph layer with static blur filter */}
          <svg
            ref={gooSvgRef}
            viewBox={`0 0 ${LOGO_VIEWBOX} ${LOGO_VIEWBOX}`}
            className="relative z-10 size-full overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter
                id={GOO_FILTER_ID}
                x="-60%"
                y="-60%"
                width="220%"
                height="220%"
                colorInterpolationFilters="sRGB"
              >
                <feGaussianBlur
                  in="SourceGraphic"
                  stdDeviation="8"
                  result="blur"
                />
                <feColorMatrix
                  in="blur"
                  mode="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
                  result="goo"
                />
              </filter>
            </defs>

            <g filter={`url(#${GOO_FILTER_ID})`} fill={AGATS_EMERALD}>
              <rect
                ref={coreRectRef}
                x={SQUIRCLE_RECT.x}
                y={SQUIRCLE_RECT.y}
                width={SQUIRCLE_RECT.width}
                height={SQUIRCLE_RECT.height}
                rx={SQUIRCLE_RECT.rx}
              />
              <circle ref={centerBlobRef} cx="60" cy="60" r="26" />
              <circle ref={blobTopLeftRef} cx="60" cy="60" r="26" />
              <circle ref={blobTopRightRef} cx="60" cy="60" r="26" />
              <circle ref={blobBottomLeftRef} cx="60" cy="60" r="26" />
              <circle ref={blobBottomRightRef} cx="60" cy="60" r="26" />
            </g>
          </svg>

          {/* Crisp final Agats Asmat spiral squircle mark */}
          <div
            ref={sharpIconRef}
            className="pointer-events-none absolute inset-0 z-20 opacity-0"
          >
            <AgatsSquircleMark
              className="size-full"
              spiralGroupRef={spiralGroupRef}
              spiralPathRef={spiralPathRef}
              stemPathRef={stemPathRef}
            />
          </div>
        </div>

        {/* Masked "agats." wordmark in Forest Ink + Emerald Dot */}
        <div ref={textMaskRef} className="overflow-hidden py-1">
          <div ref={brandTextRef} className="inline-block will-change-transform">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="-6 6 408 156"
              fill="none"
              overflow="visible"
              className="block aspect-[408/156] h-[44px] w-auto sm:h-[54px] md:h-[66px]"
              aria-hidden="true"
            >
              <g
                stroke={AGATS_FOREST}
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="40" cy="70" r="30" />
                <path d="M70 40 V100" />
                <circle cx="125" cy="70" r="30" />
                <path d="M155 40 V118 A30 30 0 0 1 125 148 A18 18 0 0 1 107 130 A9 9 0 0 1 116 121" />
                <circle cx="210" cy="70" r="30" />
                <path d="M240 40 V100" />
                <path d="M276 16 V84 A16 16 0 0 0 292 100 H298" />
                <path d="M262 42 H296" />
                <path d="M359 49 C352 37 322 37 320 54 C318 70 361 66 361 84 C361 103 328 106 317 92" />
                <circle cx="386" cy="98" r="9" fill={AGATS_EMERALD} stroke="none" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
