import React from "react";
import type { Metadata } from "next";
import { AsteriskIcon } from "@/components/Icons";
import { SplitHeading } from "@/components/SplitHeading";
import { TransitionLink } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Agats Studio handles contact inquiries, local browser storage, and your personal data privacy.",
};

const POLICY_SECTIONS = [
  {
    num: "01",
    title: "WHO WE ARE",
    body: [
      "Agats Studio is a creative, branding, and digital studio based in Yogyakarta, Indonesia.",
      "For any privacy questions or data requests, contact us directly at agatsstudio@gmail.com.",
    ],
  },
  {
    num: "02",
    title: "DATA WE COLLECT",
    body: [
      "We only collect personal information that you voluntarily send through our Contact page: your name, email address, optional company or project details, and message content.",
      "We do not run third-party behavioral tracking, ad retargeting pixels, or analytics cookies on our public pages.",
    ],
  },
  {
    num: "03",
    title: "HOW WE USE YOUR DATA",
    body: [
      "Your inquiry details are used strictly to read your brief, respond to your message, and discuss potential creative or technical collaboration.",
      "We never sell, rent, or trade your personal information to third parties for marketing.",
    ],
  },
  {
    num: "04",
    title: "STORAGE & SERVICE PROVIDERS",
    body: [
      "Contact submissions are stored in our studio database (PostgreSQL) so our team can review and follow up on inquiries.",
      "When email notifications are enabled, a copy of your contact message may be delivered to our studio inbox via Resend solely for internal reply workflow.",
    ],
  },
  {
    num: "05",
    title: "COOKIES & BROWSER STORAGE",
    body: [
      "Our public website does not set advertising or analytics tracking cookies.",
      "We store a single local preference flag in your browser's localStorage (agats-cookie-consent) solely to remember that you dismissed the privacy notice.",
      "An essential HttpOnly session cookie (agats_admin_session) is used exclusively on /admin/ routes for authorized studio administrators.",
    ],
  },
  {
    num: "06",
    title: "RETENTION & YOUR RIGHTS",
    body: [
      "We retain inquiry messages only for as long as needed to communicate with you and manage active or prospective project records.",
      "In accordance with Indonesia's Personal Data Protection Law (UU PDP No. 27 of 2022) and applicable privacy standards, you may request access, correction, or deletion of your personal data at any time by emailing agatsstudio@gmail.com.",
    ],
  },
] as const;

export default function PrivacyPage() {
  return (
    <section className="relative min-h-screen bg-[#f3f0ea] px-[var(--padding-x)] pt-[112px] pb-20 text-[#1d2b25] md:pt-[152px] md:pb-28">
      <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/70 uppercase">
            <AsteriskIcon className="spin-asterisk size-4 text-[#0f7a55]" />
            <span>LEGAL &amp; TRANSPARENCY</span>
          </div>
          <span className="rounded-full border border-[#1d2b25]/20 px-4 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#1d2b25]/70 uppercase">
            LAST UPDATED: DECEMBER 2026
          </span>
        </div>

        <div className="mt-6 border-b border-[#1d2b25]/15 pb-8 md:mt-8 md:pb-10">
          <SplitHeading
            lines={["PRIVACY", "POLICY."]}
            variant="hero"
            className="display-type text-[clamp(3rem,13vw,6.25rem)]! leading-[0.88]! text-[#1d2b25] md:text-[110px]! xl:text-[148px]!"
            fromColor="#9aa59f"
            toColor="#1d2b25"
          />
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#1d2b25]/80 md:text-lg">
            Plain-language explanation of what information Agats Studio collects,
            why we keep it minimal, and how you stay in control.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#1d2b25]/15 border-b border-[#1d2b25]/15 md:mt-14">
          {POLICY_SECTIONS.map((sec) => (
            <article
              key={sec.num}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10"
            >
              <div className="flex items-baseline gap-3 md:col-span-4">
                <span className="font-headline text-xl text-[#0f7a55] tabular-nums">
                  {sec.num}
                </span>
                <h2 className="font-headline text-3xl tracking-wide text-[#1d2b25] uppercase md:text-4xl">
                  {sec.title}
                </h2>
              </div>

              <div className="space-y-3 text-[15px] leading-relaxed text-[#1d2b25]/85 md:col-span-8 md:text-base">
                {sec.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-[#0f7a55] p-7 text-[#f3f0ea] md:mt-16 md:p-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#ff9ec4] uppercase">
              QUESTIONS OR DATA REQUESTS
            </p>
            <h2 className="mt-2 font-headline text-3xl tracking-wide uppercase md:text-4xl">
              NEED TO UPDATE OR DELETE YOUR DATA?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#f3f0ea]/85 md:text-base">
              Write to{" "}
              <a
                href="mailto:agatsstudio@gmail.com"
                className="font-semibold text-[#ff9ec4] underline underline-offset-4 hover:text-[#f3f0ea]"
              >
                agatsstudio@gmail.com
              </a>{" "}
              and we will respond promptly.
            </p>
          </div>

          <TransitionLink
            href="/contact/"
            data-cursor="TALK"
            className="inline-flex items-center gap-2 rounded-full bg-[#ff9ec4] px-6 py-3 font-headline text-xl tracking-wider text-[#1d2b25] uppercase transition-colors hover:bg-[#f3f0ea]"
          >
            <span>GO TO CONTACT →</span>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
