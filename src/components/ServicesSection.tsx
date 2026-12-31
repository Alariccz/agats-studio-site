"use client";

import React, { Fragment, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";
import { AsteriskIcon } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

// The manifesto: plain words, the asterisk token, and one keyword per service (by index).
type Part = { word: string } | { token: true } | { service: number; label: string };

const words = (text: string): Part[] => text.split(" ").map((word) => ({ word }));

const SENTENCE: Part[] = [
  ...words("We shape how a brand looks and speaks"),
  { token: true },
  ...words("through"),
  { service: 0, label: "creative solutions" },
  ...words(", put it where people actually are with a real"),
  { service: 1, label: "digital presence" },
  ...words(", and keep it moving with"),
  { service: 2, label: "performance & growth" },
  ...words("you can measure."),
];

const TOTAL = String(SERVICES.length).padStart(2, "0");

// Text colour for each service number on hover, in the site's palette.
const NUMBER_COLORS = ["#ff9ec4", "#0f7a55", "#1d2b25"];

export function ServicesSection() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const countRef = useRef<HTMLSpanElement | null>(null);
  const [active, setActive] = useState(-1);

  // The stage is pinned by CSS sticky; scrolling through it lights the sentence word by word.
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const units = gsap.utils.toArray<HTMLElement>("[data-unit]", outer);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: outer,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      units.forEach((unit, i) => {
        const at = i * 0.5;
        const kind = unit.dataset.unit;
        if (kind === "word") {
          gsap.set(unit, { opacity: 0.13 });
          tl.to(unit, { opacity: 1, duration: 0.4 }, at);
        } else if (kind === "token") {
          gsap.set(unit, { scale: 0 });
          tl.to(unit, { scale: 1, duration: 0.5, ease: "back.out(2)" }, at);
        } else {
          const marker = unit.querySelector<HTMLElement>("[data-marker]");
          gsap.set(unit, { color: "rgba(29,43,37,0.16)" });
          gsap.set(marker, { scaleX: 0 });
          tl.to(unit, { color: "#1d2b25", duration: 0.3 }, at);
          tl.to(marker, { scaleX: 1, duration: 1.2 }, at);
          const n = String(Number(kind) + 1).padStart(2, "0");
          const prev = String(Number(kind)).padStart(2, "0");
          tl.call(
            () => {
              if (countRef.current) countRef.current.textContent = tl.scrollTrigger?.direction === -1 ? prev : n;
            },
            undefined,
            at + 0.6
          );
        }
      });
      // A short hold after the last word, so the finished sentence stays in place for a moment.
      tl.to({}, { duration: 2 });
      if (countRef.current) countRef.current.textContent = "00";
    }, outer);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section id="services" className="relative bg-[#f3f0ea] text-[#1d2b25]">
        <div ref={outerRef} className="services-manifesto">
          <div className="services-stage px-[var(--padding-x)]">
            <div className="mx-auto w-full max-w-[1240px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
                  <p className="h3-type">SERVICES</p>
                </div>
                <p className="font-headline text-xl text-[#1d2b25]/45 tabular-nums md:text-2xl" aria-hidden="true">
                  <span ref={countRef} className="text-[#1d2b25]">
                    {TOTAL}
                  </span>{" "}
                  / {TOTAL}
                </p>
              </div>

              <h2 className="mt-8 text-[clamp(1.9rem,4.5vw,4.4rem)] leading-[1.16] font-medium tracking-[-0.025em] md:mt-12">
                {SENTENCE.map((part, i) => {
                  if ("word" in part) {
                    return (
                      <Fragment key={i}>
                        {i > 0 && !part.word.startsWith(",") ? " " : ""}
                        <span data-unit="word">{part.word}</span>
                      </Fragment>
                    );
                  }
                  if ("token" in part) {
                    return (
                      <Fragment key={i}>
                        {" "}
                        <span
                          data-unit="token"
                          aria-hidden="true"
                          className="inline-grid size-[0.78em] place-items-center rounded-full bg-[#0f7a55] align-[-0.08em] text-[#f3f0ea]"
                        >
                          <AsteriskIcon className="spin-asterisk size-[56%]" />
                        </span>
                      </Fragment>
                    );
                  }
                  const service = SERVICES[part.service];
                  const on = active === part.service;
                  return (
                    <Fragment key={i}>
                      {" "}
                      <span
                        data-unit={part.service}
                        onMouseEnter={() => setActive(part.service)}
                        onMouseLeave={() => setActive(-1)}
                        className={`relative isolate inline-block px-[0.14em] pt-[0.06em] align-[-0.04em] font-headline text-[1.2em] leading-[0.9] font-normal tracking-normal uppercase transition-colors duration-300 ${on ? "text-[#f3f0ea]!" : ""}`}
                      >
                        <span
                          data-marker
                          aria-hidden="true"
                          className={`absolute inset-x-0 top-[0.02em] bottom-[0.06em] -z-10 origin-left rounded-[0.12em] transition-colors duration-300 ${on ? "bg-[#1d2b25]" : "bg-[#ff9ec4]"}`}
                        />
                        {part.label}
                        <sup
                          className={`relative top-[0.25em] ml-[0.12em] align-top text-[0.3em] transition-colors duration-300 ${on ? "text-[#ff9ec4]" : "text-[#0f7a55]"}`}
                        >
                          {String(part.service + 1).padStart(2, "0")}
                        </sup>
                        <span className="sr-only"> ({service.title})</span>
                      </span>
                    </Fragment>
                  );
                })}
              </h2>
            </div>
          </div>
        </div>

        {/* Index of the three services, all details visible */}
        <div className="services-index relative px-[var(--padding-x)] pb-16 md:pb-24">
          <ul className="mx-auto grid max-w-[1240px] border-t border-[#1d2b25] md:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <li
                key={service.id}
                className={`border-b border-[#1d2b25]/18 transition-opacity duration-400 md:border-b-0 md:px-7 md:first:pl-0 md:last:pr-0 md:not-first:border-l ${active >= 0 && active !== idx ? "opacity-35" : ""}`}
                onMouseEnter={() => setActive(idx)}
                onMouseLeave={() => setActive(-1)}
              >
                <TransitionLink
                  href={`/about/#${service.id}`}
                  data-cursor="READ"
                  aria-label={`${service.title}: see details`}
                  className="group flex h-full flex-col py-6 md:pt-5 md:pb-1"
                  style={{ "--num": NUMBER_COLORS[idx] } as React.CSSProperties}
                >
                  <span
                    className={`services-num font-headline text-[64px] leading-[0.8] md:text-[96px] ${active === idx ? "is-on" : ""}`}
                    aria-hidden="true"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-headline text-[28px] leading-none uppercase md:text-[30px]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#1d2b25]/80 md:min-h-[4.7em]">
                    {service.description}
                  </p>
                  <ul className="mt-4 mb-6 grid grid-cols-2 gap-x-3.5 gap-y-1.5 text-[13.5px] leading-snug">
                    {service.items.map(({ name }) => (
                      <li key={name}>
                        <span className="font-bold text-[#0f7a55]" aria-hidden="true">
                          +{" "}
                        </span>
                        {name}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2.5 text-sm font-bold">
                    See details
                    <span
                      className="flex size-[30px] items-center justify-center rounded-full border border-current text-[13px] transition-transform duration-300 group-hover:-rotate-45"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Emerald pill CTA banner */}
      <section className="flex w-full flex-col items-center justify-center gap-6 bg-[#f3f0ea] px-[var(--padding-x)] py-14">
        <div className="flex w-full max-w-[1170px] flex-col items-center justify-between gap-6 rounded-[30px] bg-[#0f7a55] px-6 py-8 text-[#f3f0ea] md:flex-row md:rounded-full md:px-14 md:py-9">
          <p className="h2-type max-w-2xl text-center leading-[0.95]! md:text-left">
            READY TO BUILD SOMETHING DISTINCTIVE? LET&apos;S SHAPE YOUR NEXT
            CHAPTER.
          </p>
          <TransitionLink
            href="/contact/"
            data-cursor="TALK"
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#ff9ec4] px-7 py-4 font-headline text-xl tracking-wider text-[#1d2b25] uppercase transition-colors duration-200 hover:bg-[#f3f0ea]"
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
        </div>
      </section>
    </>
  );
}
