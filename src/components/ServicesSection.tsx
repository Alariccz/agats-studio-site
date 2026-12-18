"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useNearViewport } from "./useNearViewport";
import { SERVICES } from "@/lib/content";
import { DUR, EASE_OUT, prefersReducedMotion } from "@/lib/motion";
import { AsteriskIcon, ServiceSculpture } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const sculptureRef = useRef<HTMLDivElement | null>(null);
  const near = useNearViewport(sculptureRef);

  // Collapse on narrow mobile (< 640px) both on mount and viewport resize
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => {
      if (mq.matches) {
        setActiveIndex(-1);
      } else {
        setActiveIndex((prev) => (prev === -1 ? 0 : prev));
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!near || !sculptureRef.current) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sculptureRef.current,
        reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotate: -6 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: DUR.fast,
          ease: EASE_OUT,
        }
      );
    }, sculptureRef);
    return () => ctx.revert();
  }, [activeIndex, near]);

  const activeService = SERVICES[activeIndex >= 0 ? activeIndex : 0];

  return (
    <>
      <section
        id="services"
        className="relative bg-[#f3f0ea] px-[var(--padding-x)] py-5"
      >
        <div className="flex items-center gap-1.5 text-[#1d2b25]">
          <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
          <p className="h3-type">SERVICES</p>
        </div>

        <div className="mx-auto flex min-h-[420px] max-w-[1170px] flex-col items-start justify-between gap-10 py-10 md:min-h-0 md:py-16 lg:flex-row lg:items-center">
          <div className="flex w-full max-w-[700px] flex-col">
            {SERVICES.map((service, idx) => {
              const isOpen = idx === activeIndex;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={service.id}
                  className="relative border-t border-[#1d2b25]/15 py-4 pl-4 transition-colors last:border-b md:py-5 md:pl-5"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-5 bottom-5 left-0 w-1 rounded-full bg-[#0f7a55] transition-all duration-300 ${
                      isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
                    }`}
                  />

                  <h2 className="h1-type">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`service-panel-${service.id}`}
                      onClick={() =>
                        setActiveIndex((prev) => (prev === idx ? -1 : idx))
                      }
                      data-cursor={isOpen ? "CLOSE" : "OPEN"}
                      className={`group flex w-full items-center justify-between gap-4 text-left uppercase transition-colors duration-300 focus:outline-none ${
                        isOpen
                          ? "text-[#0f7a55]"
                          : "text-[#9aa59f] hover:text-[#1d2b25]"
                      }`}
                    >
                      <span className="flex items-baseline gap-4 md:gap-6">
                        <span className="font-headline text-xl tracking-wider text-[#0f7a55] tabular-nums md:text-2xl">
                          {num}
                        </span>
                        <span>{service.title}</span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 md:size-9 ${
                          isOpen
                            ? "border-[#0f7a55] bg-[#0f7a55] text-[#f3f0ea]"
                            : "border-[#1d2b25]/25 text-[#1d2b25]/60 group-hover:border-[#0f7a55] group-hover:text-[#0f7a55]"
                        }`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="size-3.5 transition-transform duration-300"
                          style={{
                            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                          }}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        >
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </span>
                    </button>
                  </h2>

                  {/* Smooth CSS grid-template-rows accordion transition */}
                  <div
                    id={`service-panel-${service.id}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mt-3 space-y-4 pl-0 pb-2 sm:pl-8 md:pl-11">
                        <p className="max-w-2xl text-[15px] text-[#1d2b25] md:text-base">
                          {service.description}
                        </p>
                        <ul className="flex flex-wrap gap-[10px]">
                          {service.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full border border-[#1d2b25]/45 px-3.5 py-1.5 text-xs text-[#1d2b25] transition-colors duration-200 hover:border-[#0f7a55] hover:bg-[#0f7a55] hover:text-[#f3f0ea] md:text-sm"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            ref={sculptureRef}
            className="flex w-full shrink-0 items-center justify-start lg:w-auto lg:justify-end"
          >
            <ServiceSculpture motif={activeService.motif} />
          </div>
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
