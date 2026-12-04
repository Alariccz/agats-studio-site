"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { BOND_PILLARS, SITE_BRAND } from "@/lib/content";
import {
  DELAY,
  DUR,
  EASE_LINEAR,
  EASE_OUT,
  EASE_PINWHEEL_IN,
  HERO_CHAR_COLORS,
  PINWHEEL_COLORS,
  STAGGER,
  prefersReducedMotion,
} from "@/lib/motion";
import {
  AsteriskIcon,
  PinwheelIcon,
  PlaceholderArtwork,
} from "@/components/Icons";
import { SplitHeading, countSplitChars } from "@/components/SplitHeading";
import { HeroMontageVideo } from "@/components/HeroMontageVideo";
import { PinnedOrangeStatements } from "@/components/PinnedOrangeStatements";
import { ClientsSection } from "@/components/ClientsSection";
import { TransitionLink } from "@/components/PageTransition";
import { PricingSection } from "@/components/PricingSection";

const HERO_LINES = ["GET TO", "KNOW US"];

const CULTURE_CARDS = [
  { id: "c1", photo: "photo-1582298538104-fe2e74c27f59", label: "AGATS NOTES", sub: "MORNING STANDUP", palette: ["#E6EFEA", "#C4DDD1", "#0F7A55"] },
  { id: "c2", photo: "photo-1574717024653-61fd2cf4d44d", label: "CRAFT ROOM", sub: "MOTION SPRINTS", palette: ["#FBE6EF", "#F5C6DA", "#FF9EC4"] },
  { id: "c3", photo: "photo-1574100004472-e536d3b6bacc", label: "DESIGN CRIT", sub: "WORKSHOP TABLE", palette: ["#E8EFEA", "#C7DCD0", "#1D2B25"] },
  { id: "c4", photo: "photo-1758520144658-c87be518b87e", label: "LAUNCH DAY", sub: "SHIPPING LIVE", palette: ["#F9E2EC", "#FF9EC4", "#0F7A55"] },
  { id: "c5", photo: "photo-1533226458520-6f71cffeaa6a", label: "TYPE LAB", sub: "GRID STUDIES", palette: ["#F3F0EA", "#D5E2DB", "#0F7A55"] },
  { id: "c6", photo: "photo-1561123760-0b8467594a63", label: "STORYBOARD", sub: "FRAME TIMING", palette: ["#F7E4EC", "#F2C4D8", "#1D2B25"] },
  { id: "c7", photo: "photo-1568808880686-d7f08f37ddfc", label: "BRAND DESK", sub: "COLOR SYSTEMS", palette: ["#E3EDE8", "#BDD9CB", "#FF9EC4"] },
  { id: "c8", photo: "photo-1641355527446-232d7f1f2c10", label: "STRATEGY WALL", sub: "AUDIENCE MAP", palette: ["#EAF0EC", "#C9DBD1", "#0F7A55"] },
  { id: "c9", photo: "photo-1790861878557-ceac982b7c4b", label: "PROTOTYPE", sub: "INTERACTION QA", palette: ["#FBE6EF", "#F4C2D7", "#0F7A55"] },
  { id: "c10", photo: "photo-1601118964938-228a89955311", label: "AGATS HOUSE", sub: "TEAM RETRO", palette: ["#E6EFEA", "#C4DDD1", "#FF9EC4"] },
];

const CULTURE_MARQUEE = [...CULTURE_CARDS, ...CULTURE_CARDS];

export default function AboutPage() {
  const pinwheelRef = useRef<HTMLSpanElement | null>(null);
  const captionRef = useRef<HTMLParagraphElement | null>(null);

  // Measured hero sequence after heading finishes:
  // - Heading ends at DELAY.heroStart + (chars - 1) * STAGGER.heroChar + DUR.heroChar (≈1.2s)
  // - Pinwheel enters +0.4s after heading ends: scale 0.3->1, opacity 0->1, color #B8A8FF->#0000FF
  //   over 0.3s (back.out(1.7)), then spins infinitely (360deg / 2s linear)
  // - Intro paragraph enters +0.5s after heading finishes: opacity 0->1, y 20->0, 0.5s
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const totalChars = countSplitChars(HERO_LINES);
    const headingEnd =
      DELAY.heroStart + (totalChars - 1) * STAGGER.heroChar + DUR.heroChar;

    const ctx = gsap.context(() => {
      if (pinwheelRef.current) {
        if (reduced) {
          gsap.fromTo(
            pinwheelRef.current,
            { opacity: 0, color: PINWHEEL_COLORS.from },
            {
              opacity: 1,
              color: PINWHEEL_COLORS.to,
              duration: DUR.pinwheelIn,
              delay: headingEnd + DELAY.pinwheelAfterHeading,
              ease: EASE_OUT,
            }
          );
        } else {
          const pinTl = gsap.timeline({
            delay: headingEnd + DELAY.pinwheelAfterHeading,
          });
          pinTl
            .fromTo(
              pinwheelRef.current,
              { scale: 0.3, opacity: 0, color: PINWHEEL_COLORS.from },
              {
                scale: 1,
                opacity: 1,
                color: PINWHEEL_COLORS.to,
                duration: DUR.pinwheelIn,
                ease: EASE_PINWHEEL_IN,
              }
            )
            .to(pinwheelRef.current, {
              rotation: 360,
              duration: DUR.pinwheelSpin,
              ease: EASE_LINEAR,
              repeat: -1,
            });
        }
      }

      if (captionRef.current) {
        gsap.fromTo(
          captionRef.current,
          reduced ? { opacity: 0 } : { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: DUR.heroIntro,
            delay: headingEnd + DELAY.introAfterHeading,
            ease: EASE_OUT,
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SECTION 0: GET TO KNOW US Hero with measured char timing, pinwheel pop+spin & montage video */}
      <section className="relative flex min-h-[85vh] w-full flex-col justify-between bg-[#f3f0ea] px-4 pt-[160px] pb-[64px] md:px-5 md:py-[80px] lg:min-h-[900px]">
        <div className="mb-8 text-xs leading-tight font-medium text-[#1d2b25]/80 md:mb-4 md:text-sm">
          <p>{SITE_BRAND.taglineLine1}</p>
          <p>{SITE_BRAND.taglineLine2}</p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="flex flex-col items-center text-center md:col-span-6 md:items-start md:text-left">
            <SplitHeading
              lines={HERO_LINES}
              variant="hero"
              className="display-type text-[#1d2b25]"
              fromColor={HERO_CHAR_COLORS.from}
              toColor={HERO_CHAR_COLORS.to}
              suffix={
                <span
                  ref={pinwheelRef}
                  className="inline-flex text-[#0f7a55] will-change-transform"
                >
                  <PinwheelIcon className="size-16 sm:size-20 md:size-24" />
                </span>
              }
            />

            <p
              ref={captionRef}
              className="mt-6 max-w-[450px] text-[15px] leading-relaxed text-[#1d2b25]/85 md:text-base"
            >
              Designers, strategists, motion engineers, curious book hoarders,
              coffee enthusiasts, and creative problem-solvers—all united around
              building digital work people actually feel.
            </p>
          </div>

          <div className="md:col-span-6">
            <HeroMontageVideo />
          </div>
        </div>
      </section>

      {/* SECTION 1: Pinned Emerald Statement Section (4 pillars, step-snapped time-based timelines) */}
      <PinnedOrangeStatements label="OUR BOND" pillars={BOND_PILLARS} />

      {/* SECTION 2: Our Careers on Deep Forest #1D2B25 */}
      <section className="relative flex min-h-[485px] items-center bg-[#0f7a55] py-4 text-[#f3f0ea] md:min-h-[540px] md:py-5">
        <div className="w-full px-[var(--padding-x)] py-6 md:py-16">
          <div className="mb-10 flex items-center gap-1.5 text-[#f3f0ea]">
            <AsteriskIcon className="spin-asterisk size-5 text-[#ff9ec4] md:size-6" />
            <p className="h3-type">OUR CAREERS</p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-12">
            <div className="flex flex-col justify-center md:col-span-7">
              <h2 className="h2-type max-w-[490px] text-[#f3f0ea]">
                GREAT WORK STARTS WITH THE RIGHT PEOPLE FINDING EACH OTHER.
              </h2>
              <p className="mt-4 max-w-[490px] text-[15px] leading-relaxed text-[#f3f0ea]/90 md:text-base">
                If you&apos;re a curious mind, a bold creator, or someone who
                loves building meaningful digital experiences, reach out with an
                open application.
              </p>
            </div>

            <div className="flex md:col-span-5 md:justify-end">
              <TransitionLink
                href="/contact/"
                data-cursor="APPLY"
                className="group flex h-full min-h-[290px] w-full flex-col justify-between bg-[#ff9ec4] p-6 text-[#1d2b25] transition-transform duration-300 hover:-translate-y-1 md:max-w-[380px] md:p-8"
              >
                <AsteriskIcon className="size-10 text-[#1d2b25] transition-transform duration-500 group-hover:rotate-90" />

                <div className="mt-8 space-y-2">
                  <h3 className="font-headline text-[26px] uppercase">
                    OPEN APPLICATION
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#1d2b25]/90">
                    We&apos;re always looking for new talent. If you&apos;re
                    interested in a role that&apos;s not currently listed, send us
                    a note and your portfolio—we&apos;ll keep you in mind as soon
                    as it opens.
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 font-headline text-[19px] tracking-wider uppercase underline underline-offset-4">
                  LET&apos;S CONNECT →
                </span>
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Our Clients (Stats + Spring + Badge + Marquee + Testimonials) */}
      <ClientsSection showTestimonials />

      {/* SECTION 4: Culture Gallery Strip on Emerald #0F7A55 */}
      <section
        data-orange-section="true"
        className="relative flex min-h-[765px] flex-col justify-between overflow-hidden bg-[#0f7a55] py-4 text-[#f3f0ea] md:min-h-[840px] md:py-5"
      >
        <div className="py-6 md:py-8">
          <div className="mb-8 flex items-center gap-1.5 px-[var(--padding-x)]">
            <AsteriskIcon className="spin-asterisk size-5 text-[#ff9ec4] md:size-6" />
            <p className="h3-type">ABOUT US</p>
          </div>

          <div className="marquee-wrapper w-full overflow-hidden pb-4">
            <div className="marquee-track flex items-start gap-5 px-[var(--padding-x)]">
              {CULTURE_MARQUEE.map((card, idx) => (
                <div
                  key={`${card.id}-${idx}`}
                  className={`shrink-0 overflow-hidden rounded-sm bg-[#f3f0ea]/20 ${
                    idx % 2 === 1
                      ? "aspect-[4/4.6] w-[220px] sm:w-[270px] md:w-[320px]"
                      : "aspect-[4/3.6] w-[220px] sm:w-[270px] md:w-[320px]"
                  }`}
                >
                  <PlaceholderArtwork
                    photo={card.photo}
                    palette={card.palette}
                    label={card.label}
                    sublabel={card.sub}
                    variant="culture"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 px-[var(--padding-x)] md:flex-row md:items-end">
            <div className="w-full max-w-[500px]">
              <h2 className="h1-type leading-[0.9]! text-[#f3f0ea]">
                AGILE, CREATIVE,
                <br />
                SLIGHTLY UNHINGED.
              </h2>
            </div>
            <TransitionLink
              href="/contact/"
              data-cursor="BOND"
              className="font-headline text-[26px] tracking-wider text-[#f3f0ea] uppercase underline underline-offset-6 transition-colors hover:text-[#ff9ec4]"
            >
              READY TO CREATE TOGETHER? LET&apos;S BOND →
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* SECTION 5: Pricing on Cream #F3F0EA */}
      <PricingSection />
    </>
  );
}
