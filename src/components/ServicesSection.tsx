"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES, type ProjectItem, type ServiceItem } from "@/lib/content";
import { EASE_LINEAR, prefersReducedMotion } from "@/lib/motion";
import { slugify } from "@/lib/validation";
import { AsteriskIcon } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

const CARD_STYLES: Record<
  string,
  { card: string; accent: string }
> = {
  "creative-solutions": {
    card: "bg-[#ff9ec4] text-[#1d2b25]",
    accent: "text-[#1d2b25]",
  },
  "digital-presence": {
    card: "bg-[#0f7a55] text-[#f3f0ea]",
    accent: "text-[#ff9ec4]",
  },
  "performance-growth": {
    card: "bg-[#1d2b25] text-[#f3f0ea]",
    accent: "text-[#ff9ec4]",
  },
};

function ServiceMedia({
  service,
  projects,
}: {
  service: ServiceItem;
  projects: ProjectItem[];
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => setCanPlay(!prefersReducedMotion()), []);

  // Play only while the card is on screen, so the clips download when needed.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !canPlay) return;
    if (paused) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [canPlay, paused]);

  const linked = service.work.flatMap(
    (name) => projects.find((p) => p.name.toLowerCase() === name.toLowerCase()) ?? []
  );

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden md:h-full md:flex-none">
      <video
        ref={videoRef}
        src={`/videos/services/${service.id}.mp4`}
        poster={`/videos/services/${service.id}.jpg`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 size-full object-cover"
      />
      {linked.length > 0 && (
        <ul className="absolute bottom-4 left-4 flex flex-wrap gap-2 pr-16">
          {linked.map((project) => (
            <li key={project.id}>
              <TransitionLink
                href={`/work/${slugify(project.name) || project.id}/`}
                data-cursor="VIEW"
                className="inline-flex min-h-9 items-center rounded-full bg-[#f3f0ea] px-4 text-sm font-semibold text-[#1d2b25] transition-colors duration-200 hover:bg-[#1d2b25] hover:text-[#f3f0ea]"
              >
                {project.name}
              </TransitionLink>
            </li>
          ))}
        </ul>
      )}
      {canPlay && (
        <button
          type="button"
          aria-label={`${paused ? "Play" : "Pause"} ${service.title} video`}
          onClick={() => setPaused((prev) => !prev)}
          className="absolute right-4 bottom-4 flex size-9 items-center justify-center rounded-full bg-[#1d2b25]/75 text-[#f3f0ea] transition-colors duration-200 hover:bg-[#1d2b25]"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true">
            {paused ? (
              <path d="M4 2.5v11l9-5.5z" />
            ) : (
              <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />
            )}
          </svg>
        </button>
      )}
    </div>
  );
}

export function ServicesSection({ projects = [] }: { projects?: ProjectItem[] }) {
  const stackRef = useRef<HTMLDivElement | null>(null);

  // CSS sticky does the stacking. This only shrinks a card while the next one covers it.
  useEffect(() => {
    if (!stackRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".service-card");
      cards.slice(0, -1).forEach((card, idx) => {
        const next = cards[idx + 1];
        gsap.to(card.firstElementChild, {
          scale: 1 - (cards.length - 1 - idx) * 0.025,
          ease: EASE_LINEAR,
          scrollTrigger: {
            trigger: next,
            start: "top bottom",
            end: () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
    }, stackRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        id="services"
        className="relative bg-[#f3f0ea] px-[var(--padding-x)] pt-16 pb-10 md:pt-24"
      >
        <div className="flex items-center gap-1.5 text-[#1d2b25]">
          <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
          <p className="h3-type">SERVICES</p>
        </div>

        <div ref={stackRef} className="service-stack mx-auto mt-8 max-w-[1240px] md:mt-12">
          {SERVICES.map((service, idx) => {
            const style = CARD_STYLES[service.id];
            return (
              <div
                key={service.id}
                className="service-card"
                style={{ "--i": idx, "--after": SERVICES.length - 1 - idx } as React.CSSProperties}
              >
                <article
                  className={`flex h-full origin-top flex-col overflow-hidden rounded-[24px] md:grid md:grid-cols-[1.35fr_1fr] md:rounded-[30px] ${style.card}`}
                >
                  {/* Phones: title, video, then text, so the video stays in view longest. */}
                  <div className="contents md:flex md:flex-col md:justify-between md:gap-4 md:px-8 md:pb-8">
                    <h2 className="flex h-[var(--service-strip)] shrink-0 items-center gap-3 px-5 font-headline text-[8.4vw] leading-none whitespace-nowrap uppercase sm:text-[2.75rem] md:gap-5 md:px-0 md:text-[clamp(2rem,5vw,4.25rem)]">
                      <span className={`text-xl tabular-nums md:text-2xl ${style.accent}`}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {service.title}
                    </h2>
                    <div className="order-1 px-5 pt-4 pb-5 md:order-none md:p-0">
                      <p className="max-w-[36ch] text-base leading-snug font-medium md:text-xl lg:text-2xl">
                        {service.description}
                      </p>
                      <ul className="mt-2.5 text-[13px] leading-relaxed md:mt-6 md:grid md:grid-cols-2 md:gap-x-5 md:gap-y-1.5 md:text-[15px] md:leading-snug">
                        {service.items.map(({ name }) => (
                          <li
                            key={name}
                            className="inline not-last:after:content-['\00a0·_'] md:block md:not-last:after:content-none"
                          >
                            {name}
                          </li>
                        ))}
                      </ul>
                      <TransitionLink
                        href={`/about/#${service.id}`}
                        aria-label={`See details about ${service.title}`}
                        data-cursor="READ"
                        className="mt-3 inline-block text-sm font-bold underline underline-offset-4 md:mt-6 md:text-base"
                      >
                        See details
                      </TransitionLink>
                    </div>
                  </div>
                  <ServiceMedia service={service} projects={projects} />
                </article>
              </div>
            );
          })}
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
