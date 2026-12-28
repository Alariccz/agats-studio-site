"use client";

import React from "react";
import { PRICING_ADDONS, PRICING_PLANS, type PricingTone } from "@/lib/content";
import { AsteriskIcon, ScallopedBlobShape } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";

/** Colour recipe per card: flat blocks in the site's three brand colours. */
const TONES: Record<
  PricingTone,
  { card: string; muted: string; bullet: string; rule: string; cursor?: string }
> = {
  cream: {
    card: "bg-[#f3f0ea] text-[#1d2b25] border border-[#1d2b25]/25",
    muted: "text-[#1d2b25]/75",
    bullet: "text-[#0f7a55]",
    rule: "border-[#1d2b25]/20",
  },
  emerald: {
    card: "bg-[#0f7a55] text-[#f3f0ea]",
    muted: "text-[#f3f0ea]/80",
    bullet: "text-[#ff9ec4]",
    rule: "border-[#f3f0ea]/25",
  },
  pink: {
    card: "bg-[#ff9ec4] text-[#1d2b25]",
    muted: "text-[#1d2b25]/75",
    bullet: "text-[#0f7a55]",
    rule: "border-[#1d2b25]/20",
    cursor: "#0f7a55", // keep the pink cursor dot visible on the pink card
  },
};

export function PricingSection() {
  return (
    <section id="pricing" className="relative scroll-mt-16 bg-[#f3f0ea] px-[var(--padding-x)] pt-6 pb-16 text-[#1d2b25] md:pt-8 md:pb-24">
      <div className="flex items-center gap-1.5">
        <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
        <p className="h3-type">OUR PRICING</p>
      </div>

      <div className="mt-10 mb-10 flex flex-col items-start justify-between gap-4 md:mt-14 md:mb-14 md:flex-row md:items-end">
        <h2 className="h1-type max-w-[620px] leading-[0.9]!">
          PICK YOUR PACE.
          <br />
          <span className="text-[#0f7a55]">WE&apos;LL BUILD THE REST.</span>
        </h2>
        <p className="max-w-[380px] text-[15px] leading-relaxed text-[#1d2b25]/80 md:text-base">
          Clear starting prices, no hidden fees. Every project begins with a free
          discovery call, and we&apos;ll send a fixed quote before any work starts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PRICING_PLANS.map((plan) => {
          const t = TONES[plan.tone];
          return (
            <article
              key={plan.id}
              data-cursor-color={t.cursor}
              className={`group relative flex min-h-[560px] flex-col p-6 transition-transform duration-300 hover:-translate-y-1 md:p-8 ${t.card}`}
            >
              {plan.badge && (
                <div className="absolute -top-6 right-5 flex size-24 rotate-12 items-center justify-center md:-top-8 md:size-28">
                  <ScallopedBlobShape className="absolute inset-0 size-full text-[#ff9ec4] transition-transform duration-500 group-hover:rotate-45" />
                  <span className="relative z-10 text-center font-headline text-[15px] leading-none tracking-wide text-[#1d2b25] uppercase md:text-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              <AsteriskIcon className={`size-9 transition-transform duration-500 group-hover:rotate-90 ${t.bullet}`} />

              <h3 className="mt-6 font-headline text-[34px] leading-none uppercase md:text-[40px]">
                {plan.name}
              </h3>
              <p className={`mt-2 max-w-[300px] text-[15px] leading-snug ${t.muted}`}>
                {plan.forWho}
              </p>

              <div className={`mt-6 border-t pt-5 ${t.rule}`}>
                <p className={`text-xs font-semibold tracking-wider uppercase ${t.muted}`}>
                  {plan.priceNote}
                </p>
                <p className="font-headline text-[64px] leading-[0.9] md:text-[72px]">
                  {plan.price}
                </p>
              </div>

              <ul className="mt-6 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px] leading-snug">
                    <AsteriskIcon className={`mt-[3px] size-3.5 shrink-0 ${t.bullet}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className={`mt-8 flex items-end justify-between gap-4 border-t pt-5 ${t.rule}`}>
                <div>
                  <p className={`text-xs font-semibold tracking-wider uppercase ${t.muted}`}>Timeline</p>
                  <p className="font-headline text-[22px] uppercase">{plan.timeline}</p>
                </div>
                <TransitionLink
                  href={`/contact/?plan=${plan.id}`}
                  data-cursor="TALK"
                  className="font-headline text-[20px] tracking-wider uppercase underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  START PROJECT →
                </TransitionLink>
              </div>
            </article>
          );
        })}
      </div>

      {/* Add-ons list */}
      <div className="mt-16 md:mt-20">
        <div className="mb-4 flex items-center gap-1.5">
          <AsteriskIcon className="size-4 text-[#0f7a55]" />
          <p className="h3-type">ADD-ONS</p>
        </div>
        <ul className="border-t border-[#1d2b25]/25">
          {PRICING_ADDONS.map((a) => (
            <li
              key={a.name}
              className="flex flex-col justify-between gap-1 border-b border-[#1d2b25]/25 py-4 transition-colors hover:text-[#0f7a55] sm:flex-row sm:items-baseline"
            >
              <span className="font-headline text-[26px] leading-none uppercase md:text-[32px]">{a.name}</span>
              <span className="font-headline text-[22px] leading-none text-[#0f7a55] uppercase md:text-[26px]">
                {a.price}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[13px] text-[#1d2b25]/70">
          All prices in Indonesian Rupiah, excluding domain, hosting, and third-party
          licenses. Final quotes depend on scope.
        </p>
      </div>
    </section>
  );
}
