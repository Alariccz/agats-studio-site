"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HERO_WORDS,
  SITE_BRAND,
  type BlogPost,
} from "@/lib/content";
import {
  DUR,
  EASE_IO,
  EASE_LINEAR,
  EASE_OUT,
  HERO_WORD_INTERVAL_MS,
  MANIFESTO_TIMELINE,
  STAGGER,
  prefersReducedMotion,
} from "@/lib/motion";
import {
  AsteriskIcon,
  ScallopedBlobShape,
} from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";
import { ServicesSection } from "@/components/ServicesSection";
import { FeaturedWorkSection } from "@/components/FeaturedWorkSection";
import { ClientsSection } from "@/components/ClientsSection";
import { BondCirclesSection } from "@/components/BondCirclesSection";
import { BlogCardsGrid } from "@/components/BlogCardsGrid";

gsap.registerPlugin(ScrollTrigger);

export function HomePageClient({ latestPosts }: { latestPosts: BlogPost[] }) {
  const [wordIdx, setWordIdx] = useState(0);
  const heroWordRef = useRef<HTMLSpanElement | null>(null);
  const manifestoRef = useRef<HTMLElement | null>(null);
  const waveSvgRef = useRef<SVGSVGElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const manifestoH2Ref = useRef<HTMLHeadingElement | null>(null);

  // Cycle hero middle word starting from "ALL-IN-ONE"
  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % HERO_WORDS.length);
    }, HERO_WORD_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  // Animate hero split chars on word change
  useEffect(() => {
    if (!heroWordRef.current) return;
    const reduced = prefersReducedMotion();
    const chars = heroWordRef.current.querySelectorAll("[data-hero-char]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        reduced ? { opacity: 0.4 } : { opacity: 0.3, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: DUR.base,
          stagger: STAGGER.char,
          ease: EASE_OUT,
        }
      );
    }, heroWordRef);
    return () => ctx.revert();
  }, [wordIdx]);

  // Pinned Blue Manifesto two-stage sequence:
  // 1) Solid wavy text1 slides across the curve first (opaque, never transparent)
  // 2) After text1 exits, text2 rises and fades in cleanly
  useEffect(() => {
    if (!manifestoRef.current || !textPathRef.current || !waveSvgRef.current || !manifestoH2Ref.current) {
      return;
    }

    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(waveSvgRef.current, { opacity: 0 });
        gsap.set(manifestoH2Ref.current, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(waveSvgRef.current, { opacity: 1 });
      gsap.set(textPathRef.current, {
        attr: { startOffset: MANIFESTO_TIMELINE.waveStartOffset },
      });
      gsap.set(manifestoH2Ref.current, {
        opacity: 0,
        y: MANIFESTO_TIMELINE.statementOffsetY,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: manifestoRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      // Stage 1: Wavy opaque text1 slides along the curve
      tl.to(
        textPathRef.current,
        {
          attr: { startOffset: MANIFESTO_TIMELINE.waveEndOffset },
          ease: EASE_LINEAR,
          duration: MANIFESTO_TIMELINE.waveSlideDur,
        },
        0
      )
        // Fade wavy text1 out as it completes its slide
        .to(
          waveSvgRef.current,
          {
            opacity: 0,
            ease: EASE_IO,
            duration: MANIFESTO_TIMELINE.waveFadeDur,
          },
          MANIFESTO_TIMELINE.waveFadeAt
        )
        // Stage 2: Text2 appears only after text1 finishes sliding
        .to(
          manifestoH2Ref.current,
          {
            opacity: 1,
            y: 0,
            ease: EASE_OUT,
            duration: MANIFESTO_TIMELINE.statementInDur,
          },
          MANIFESTO_TIMELINE.statementInAt
        )
        // Hold text2 clearly visible through the remainder of the pinned track
        .to(
          manifestoH2Ref.current,
          {
            opacity: 1,
            duration: MANIFESTO_TIMELINE.statementHoldDur,
          }
        );
    }, manifestoRef);

    return () => ctx.revert();
  }, []);

  const currentWord = HERO_WORDS[wordIdx];

  return (
    <>
      {/* SECTION 0: Full-viewport emerald hero (exact padding 16px mobile, 20px desktop) */}
      <section
        data-orange-section="true"
        className="relative flex h-svh min-h-[652px] w-full flex-col justify-between bg-[#0f7a55] p-[var(--padding-x)] text-[#f3f0ea]"
      >
        <div className="mt-[58px] text-xs leading-tight font-medium text-[#f3f0ea]/95 md:text-sm">
          <p>{SITE_BRAND.taglineLine1}</p>
          <p>{SITE_BRAND.taglineLine2}</p>
        </div>

        <div className="flex flex-col">
          <h1 className="display-type flex flex-col text-[#f3f0ea]">
            <span>Your</span>
            <span
              ref={heroWordRef}
              className="inline-block min-h-[0.86em] text-[#f3f0ea]"
              aria-live="polite"
            >
              {currentWord.split("").map((ch, idx) => (
                <span
                  key={`${currentWord}-${idx}`}
                  data-hero-char=""
                  className="inline-block"
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </span>
          </h1>

          <div className="mt-1 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
            <h1 className="display-type text-[#f3f0ea]">agency</h1>
            <div className="flex items-center gap-4 md:gap-5">
              <AsteriskIcon className="spin-pinwheel size-20 text-[#ff9ec4] md:size-28 lg:size-32" />
              <TransitionLink
                href="/contact/"
                data-cursor="BOND"
                className="blob-cta-wobble group relative inline-flex size-24 shrink-0 items-center justify-center bg-[#ff9ec4] text-[#1d2b25] md:size-32"
              >
                <ScallopedBlobShape className="pointer-events-none absolute -inset-1 size-[108%] text-[#ff9ec4] transition-transform duration-500 group-hover:rotate-12" />
                <span className="relative z-10 font-headline text-base tracking-wide uppercase md:text-lg">
                  LET&apos;S BOND
                </span>
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Pinned Forest Manifesto */}
      <section ref={manifestoRef} data-cursor-color="#0f7a55" className="relative h-[400vh] md:h-[500vh]">
        <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#ff9ec4] text-[#0f7a55]">
          <div className="absolute top-0 left-0 flex items-center gap-1.5 p-[var(--padding-x)] text-[#0f7a55]">
            <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
            <p className="h3-type">OUR MANIFESTO</p>
          </div>

          <svg
            ref={waveSvgRef}
            className="pointer-events-none absolute top-1/2 left-1/2 h-auto w-[195%] -translate-x-1/2 -translate-y-1/2 opacity-100 md:w-full"
            viewBox="0 0 1440 320"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <path
                id="manifestoWave"
                d="M-120,190 C180,30 420,310 720,160 C1020,10 1260,290 1560,150"
              />
            </defs>
            <text>
              <textPath
                ref={textPathRef}
                href="#manifestoWave"
                startOffset="42%"
                fill="#0f7a55"
                className="font-headline text-[82px] uppercase md:text-[112px]"
              >
                THE BOND BEHIND BRAND SUCCESS
              </textPath>
            </text>
          </svg>

          <h2
            ref={manifestoH2Ref}
            className="h1-type relative z-10 max-w-[1240px] px-[var(--padding-x)] text-center text-[#0f7a55] opacity-0"
          >
            WE BRING STRATEGY, CREATIVITY, AND AGILE APPROACH TOGETHER TO HELP
            BRANDS CONNECT WITH PEOPLE, AND TURN THAT CONNECTION INTO REAL
            RESULTS.
          </h2>
        </div>
      </section>

      {/* SECTION 2 & 3: Services Accordion + Emerald Pill CTA */}
      <ServicesSection />

      {/* SECTION 4: Featured Work List */}
      <FeaturedWorkSection />

      {/* SECTION 5: Our Clients (Stats + Spring + Badge + Marquee) */}
      <ClientsSection showTestimonials={false} />

      {/* SECTION 6: Pinned Bond section — converging emerald circles over cream reveal "NICE TO / BOND / WITH YOU" */}
      <BondCirclesSection />

      {/* SECTION 7: Latest News / Blog Cards on Emerald #0F7A55 */}
      <section className="relative bg-[#0f7a55] pt-4 pb-6 text-[#f3f0ea] md:py-10">
        <div className="mb-8 flex items-center gap-1.5 px-[var(--padding-x)] md:mb-12 md:justify-center">
          <AsteriskIcon className="spin-asterisk size-5 text-[#ff9ec4] md:size-6" />
          <p className="h3-type">LATEST NEWS</p>
        </div>

        <div className="mx-auto max-w-[808px] px-[var(--padding-x)] text-center">
          <h2 className="h2-type leading-[1.04]! text-[#f3f0ea]">
            We create, but we also reflect. Explore what we’ve been
            thinking about lately.
          </h2>
        </div>

        <BlogCardsGrid
          posts={latestPosts.slice(0, 3)}
          variant="on-blue"
          shape="scallop"
        />

        <div className="mt-10 flex justify-center">
          <TransitionLink
            href="/blog/"
            data-cursor="READ"
            className="font-headline text-[26px] tracking-wider text-[#f3f0ea] uppercase underline underline-offset-6 transition-colors hover:text-[#ff9ec4]"
          >
            SEE MORE
          </TransitionLink>
        </div>
      </section>
    </>
  );
}
