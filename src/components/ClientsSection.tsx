"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CLIENT_LOGOS, TESTIMONIALS } from "@/lib/content";
import type { ManagedClient } from "@/lib/clients-repository";
import {
  DUR,
  EASE_OUT,
  QUOTE_INTERVAL_MS,
  prefersReducedMotion,
} from "@/lib/motion";
import { AsteriskIcon, ClientLogoImg } from "@/components/Icons";

export function ClientsSection({
  showTestimonials = false,
  testimonialsOnly = false,
  clients,
}: {
  showTestimonials?: boolean;
  testimonialsOnly?: boolean;
  clients?: ManagedClient[];
}) {
  const quoteRef = useRef<HTMLDivElement | null>(null);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const displayClients =
    clients && clients.length > 0
      ? clients.map((c) => ({
          id: c.id,
          name: c.name,
          style: c.style,
          logoUrl: c.logoUrl,
          websiteUrl: c.websiteUrl,
        }))
      : CLIENT_LOGOS.map((c, idx) => ({
          id: `static-${idx}`,
          name: c.name,
          style: c.style,
          logoUrl: undefined as string | undefined,
          websiteUrl: undefined as string | undefined,
        }));

  useEffect(() => {
    if (!showTestimonials) return;
    const id = window.setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, QUOTE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [showTestimonials]);

  useEffect(() => {
    if (!quoteRef.current) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        quoteRef.current,
        reduced ? { opacity: 0.4 } : { opacity: 0.2, y: 20 },
        { opacity: 1, y: 0, duration: DUR.quote, ease: EASE_OUT }
      );
    }, quoteRef);
    return () => ctx.revert();
  }, [quoteIdx]);

  const activeTestimonial = TESTIMONIALS[quoteIdx];

  return (
    <section
      className={`relative overflow-hidden bg-[#f3f0ea] ${
        testimonialsOnly ? "py-16 md:py-24" : "py-14 md:py-20"
      }`}
    >
      {!testimonialsOnly && (
        <div className="mx-auto max-w-[1240px] px-[var(--padding-x)]">
          <div className="flex items-center gap-1.5 text-[#1d2b25]">
            <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
            <p className="h3-type">OUR CLIENTS</p>
          </div>

          <h2 className="display-type mt-8 flex flex-col text-[clamp(3rem,13.8vw,6.25rem)]! text-[#1d2b25] md:mt-12 md:text-[120px]! xl:text-[170px]!">
            <span className="flex flex-wrap items-center gap-x-4 gap-y-3 md:gap-x-6">
              <span>BRANDS WE</span>
              <span className="inline-flex items-center gap-2.5 rounded-full bg-[#0f7a55] px-4 py-1.5 font-headline text-xl leading-none tracking-wider text-[#f3f0ea] sm:px-5 sm:py-2 sm:text-2xl md:px-7 md:py-3 md:text-5xl">
                <AsteriskIcon className="spin-asterisk size-5 text-[#ff9ec4] md:size-7" />
                <span className="tabular-nums">9.6 / 10</span>
              </span>
            </span>
            <span>
              GROW <span className="text-[#0f7a55]">WITH</span> PRIDE.
            </span>
          </h2>

          {/* Hairline Partner Grid */}
          <div className="mt-12 grid grid-cols-2 border-t border-l border-[#1d2b25]/15 md:mt-16 md:grid-cols-4">
            {displayClients.map((logo, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const content = (
                <>
                  <span className="absolute top-3 left-3.5 font-headline text-sm tracking-wider text-[#0f7a55] tabular-nums md:top-4 md:left-4">
                    {num}
                  </span>
                  {logo.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={logo.logoUrl}
                      alt={`${logo.name} partner logo`}
                      className="max-h-12 w-auto max-w-[160px] object-contain opacity-80 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 md:max-h-14"
                    />
                  ) : (
                    <ClientLogoImg
                      name={logo.name.toUpperCase()}
                      style={logo.style}
                    />
                  )}
                </>
              );

              if (logo.websiteUrl) {
                return (
                  <a
                    key={logo.id}
                    href={logo.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={logo.name}
                    className="group relative flex items-center justify-center border-r border-b border-[#1d2b25]/15 px-3 py-8 transition-colors duration-300 hover:bg-[#ff9ec4]/25 sm:px-4 sm:py-10 md:py-14"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div
                  key={logo.id}
                  className="group relative flex items-center justify-center border-r border-b border-[#1d2b25]/15 px-3 py-8 transition-colors duration-300 hover:bg-[#ff9ec4]/25 sm:px-4 sm:py-10 md:py-14"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Testimonials carousel (shown on /about) */}
      {showTestimonials && (
        <div
          className={`mx-auto max-w-[1040px] px-[var(--padding-x)] text-center ${
            testimonialsOnly
              ? "py-4"
              : "mt-20 pt-12 pb-28 md:mt-24 md:pt-16 md:pb-36"
          }`}
        >
          {testimonialsOnly && (
            <div className="mb-10 flex items-center justify-center gap-1.5 text-[#1d2b25]">
              <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
              <p className="h3-type">CLIENT VOICES</p>
            </div>
          )}
          <div ref={quoteRef} className="min-h-[210px] md:min-h-[240px]">
            <blockquote className="font-headline text-[26px] leading-[1.08] tracking-normal text-[#1d2b25]/85 uppercase sm:text-3xl md:text-[42px]">
              {activeTestimonial.quote}
            </blockquote>
            <p className="mt-6 font-headline text-[19px] tracking-wider text-[#1d2b25] uppercase">
              {activeTestimonial.author}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2.5">
            {TESTIMONIALS.map((item, idx) => {
              const active = idx === quoteIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setQuoteIdx(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    active ? "w-8 bg-[#0f7a55]" : "w-2.5 bg-[#9aa59f] hover:bg-[#1d2b25]/60"
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
