"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { BlogPost, ProjectItem } from "@/lib/content";
import type { ManagedClient } from "@/lib/clients-repository";
import {
  EASE_IO,
  EASE_LINEAR,
  EASE_OUT,
  MANIFESTO_TIMELINE,
  prefersReducedMotion,
} from "@/lib/motion";
import { AsteriskIcon } from "@/components/Icons";
import { AgatsHeroSection } from "@/components/AgatsHeroSection";
import { useNearViewport } from "./useNearViewport";
import { TransitionLink } from "@/components/PageTransition";
import { ServicesSection } from "@/components/ServicesSection";
import { FeaturedWorkSection } from "@/components/FeaturedWorkSection";
import { ClientsSection } from "@/components/ClientsSection";
import { BondCirclesSection } from "@/components/BondCirclesSection";
import { BlogCardsGrid } from "@/components/BlogCardsGrid";

gsap.registerPlugin(ScrollTrigger);

export function HomePageClient({
  latestPosts,
  clients,
  projects,
}: {
  latestPosts: BlogPost[];
  clients?: ManagedClient[];
  projects?: ProjectItem[];
}) {
  const manifestoRef = useRef<HTMLElement | null>(null);
  const nearManifesto = useNearViewport(manifestoRef);
  const waveSvgRef = useRef<SVGSVGElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const manifestoH2Ref = useRef<HTMLHeadingElement | null>(null);

  // Pinned Manifesto two-stage sequence:
  // 1) Solid wavy text1 slides across the curve first
  // 2) After text1 exits, text2 rises and fades in cleanly
  useEffect(() => {
    if (
      !manifestoRef.current ||
      !textPathRef.current ||
      !waveSvgRef.current ||
      !manifestoH2Ref.current
    ) {
      return;
    }

    const reduced = prefersReducedMotion();
    if (!reduced && !nearManifesto) return;
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(manifestoRef.current, { height: "auto" });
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

      tl.to(
        textPathRef.current,
        {
          attr: { startOffset: MANIFESTO_TIMELINE.waveEndOffset },
          ease: EASE_LINEAR,
          duration: MANIFESTO_TIMELINE.waveSlideDur,
        },
        0
      )
        .to(
          waveSvgRef.current,
          {
            opacity: 0,
            ease: EASE_IO,
            duration: MANIFESTO_TIMELINE.waveFadeDur,
          },
          MANIFESTO_TIMELINE.waveFadeAt
        )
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
        .to(manifestoH2Ref.current, {
          opacity: 1,
          duration: MANIFESTO_TIMELINE.statementHoldDur,
        });
    }, manifestoRef);

    return () => ctx.revert();
  }, [nearManifesto]);

  return (
    <>
      {/* SECTION 0: Flat-Graphic Asymmetric Agats Hero */}
      <AgatsHeroSection />

      {/* SECTION 1: Pinned Wavy Pink Manifesto */}
      <section
        ref={manifestoRef}
        data-cursor-color="#0f7a55"
        className="relative h-[400vh] md:h-[500vh]"
      >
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
                CRAFTED TO MOVE BRANDS FORWARD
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
      <ServicesSection projects={projects} />

      <section className="relative bg-[#f3f0ea] px-[var(--padding-x)] py-16 text-[#1d2b25] md:py-24">
        <h2 className="h3-type flex items-center gap-2">
          <AsteriskIcon className="spin-asterisk size-6 text-[#0f7a55]" />
          OUR PROCESS
        </h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Discovery", "We meet with you to understand your audience, agree on goals, and set the scope and timeline."],
            ["Design", "We sketch the structure and explore visual directions. Your feedback shapes the design we take into production."],
            ["Production", "We build the pages, create motion, and test the experience across phones and desktops."],
            ["Delivery", "We review the final details with you, launch the site, and show your team how to keep it updated."],
          ].map(([step, description], index) => (
            <li key={step} className="border-t border-[#1d2b25]/30 pt-4">
              <h3 className="flex items-start gap-3 font-headline text-4xl uppercase md:text-5xl">
                <span className="text-xl text-[#0f7a55]">0{index + 1}</span>
                {step}
              </h3>
              <p className="mt-3 leading-relaxed">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* SECTION 4: Featured Work List + Floating Cursor Preview */}
      <FeaturedWorkSection projects={projects} />

      {/* SECTION 5: Clients Partner Grid */}
      <ClientsSection showTestimonials={false} clients={clients} />

      {/* SECTION 6: Deep Forest Arch Studio Ethos Showcase */}
      <BondCirclesSection />

      {/* SECTION 7: Studio Journal / Blog Cards on Emerald #0F7A55 */}
      <section className="relative bg-[#0f7a55] pt-8 pb-12 text-[#f3f0ea] md:py-14">
        <div className="mx-auto mb-10 flex max-w-[1240px] flex-col items-start justify-between gap-6 px-[var(--padding-x)] md:mb-14 md:flex-row md:items-end">
          <div className="max-w-[740px]">
            <div className="mb-4 flex items-center gap-1.5">
              <AsteriskIcon className="spin-asterisk size-5 text-[#ff9ec4] md:size-6" />
              <p className="h3-type">STUDIO JOURNAL</p>
            </div>
            <h2 className="h2-type leading-[1.04]! text-[#f3f0ea]">
              We create, but we also reflect. Explore what we’ve been
              thinking about lately.
            </h2>
          </div>

          <TransitionLink
            href="/blog/"
            data-cursor="READ"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#f3f0ea]/40 px-6 py-3 font-headline text-xl tracking-wider text-[#f3f0ea] uppercase transition-colors duration-200 hover:border-[#ff9ec4] hover:text-[#ff9ec4]"
          >
            <span>SEE ALL STORIES</span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <path
                d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </TransitionLink>
        </div>

        <BlogCardsGrid
          posts={latestPosts.slice(0, 3)}
          variant="on-blue"
        />
      </section>
    </>
  );
}
