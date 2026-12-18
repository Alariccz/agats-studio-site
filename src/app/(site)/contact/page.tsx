"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { z } from "zod";
import { PRICING_PLANS } from "@/lib/content";
import { EASE_OUT, prefersReducedMotion } from "@/lib/motion";
import { AsteriskIcon } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";

const PROJECT_SCOPES = [
  "Brand Identity",
  "Motion & Web",
  "Creative Direction",
  "Campaign & Growth",
  "Full Retainer",
] as const;

const BUDGET_TIERS = [
  "< IDR 750K",
  "IDR 750K – 1.5M",
  "IDR 1.5M – 10M",
  "IDR 10M+",
  "Flexible",
] as const;

const DRAFT_KEY = "agats:contact-draft:v1";
const draftSchema = z.object({
  name: z.string(),
  company: z.string(),
  email: z.string(),
  message: z.string(),
  scopes: z.array(z.enum(PROJECT_SCOPES)),
  budget: z.union([z.literal(""), z.enum(BUDGET_TIERS)]),
  mode: z.enum(["brief", "quick"]),
  packageName: z.string(),
  planId: z.string().nullable(),
});

export default function ContactPage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [mode, setMode] = useState<"brief" | "quick">("brief");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [studioTime, setStudioTime] = useState("");
  const [packageName, setPackageName] = useState("");
  const [draftReady, setDraftReady] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
    scopes: [] as string[],
    budget: "",
    website: "",
  });

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("plan");
    const plan = PRICING_PLANS.find((item) => item.id === id);
    let draft;
    try {
      draft = draftSchema.safeParse(JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "null")).data;
    } catch {
      // The form also works without browser storage.
    }
    if (draft) {
      const { mode, packageName, planId, ...fields } = draft;
      setFormData({ ...fields, website: "" });
      setMode(mode);
      setPackageName(packageName);
    }
    if (plan && draft?.planId !== id) {
      setMode("brief");
      setPackageName(plan.name);
      setFormData((prev) => ({ ...prev, scopes: ["Motion & Web"] }));
    }
    setDraftReady(true);
  }, []);

  useEffect(() => {
    if (!draftReady) return;
    const { name, company, email, message, scopes, budget } = formData;
    try {
      if (submitted) {
        sessionStorage.removeItem(DRAFT_KEY);
        return;
      }
      const planId = new URLSearchParams(window.location.search).get("plan");
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({
        name, company, email, message, scopes, budget, mode, packageName, planId,
      }));
    } catch {
      // Storage may be blocked or full.
    }
  }, [draftReady, formData, mode, packageName, submitted]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setStudioTime(`${formatted} WIB`);
      } catch {
        setStudioTime("WIB");
      }
    };

    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(id);
  }, [copied]);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;
    const els =
      sectionRef.current.querySelectorAll<HTMLElement>("[data-contact-reveal]");
    if (!els.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        els,
        { y: 20, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: EASE_OUT,
          clearProps: "transform,opacity",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleScope = (scope: string) => {
    setFormData((prev) => ({
      ...prev,
      scopes: prev.scopes.includes(scope)
        ? prev.scopes.filter((s) => s !== scope)
        : [...prev.scopes, scope],
    }));
  };

  const selectBudget = (tier: string) => {
    setFormData((prev) => ({
      ...prev,
      budget: prev.budget === tier ? "" : tier,
    }));
  };

  const handleCopyEmail = async () => {
    const email = "agatsstudio@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    const metaLines: string[] = [];
    if (packageName) metaLines.push(`Package: ${packageName}`);
    if (formData.company.trim()) metaLines.push(`Company: ${formData.company.trim()}`);
    if (formData.scopes.length > 0) metaLines.push(`Scope: ${formData.scopes.join(", ")}`);
    if (formData.budget) metaLines.push(`Budget: ${formData.budget}`);
    const prefix = metaLines.length > 0 ? `[${metaLines.join(" | ")}]\n\n` : "";
    const composedMessage = `${prefix}${formData.message.trim() || "Project inquiry via conversational brief."}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:
            formData.name.trim() ||
            (mode === "quick" ? "Quick Note Visitor" : ""),
          email: formData.email,
          phone: "",
          message: composedMessage,
          website: formData.website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data.error || "Failed to send message. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setPackageName("");
    setSubmitted(false);
    setFormData({
      name: "",
      company: "",
      email: "",
      message: "",
      scopes: [],
      budget: "",
      website: "",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[82vh] bg-[#f3f0ea] px-[var(--padding-x)] pt-[112px] pb-20 text-[#1d2b25] md:pt-[152px] md:pb-28"
    >
      <div className="mx-auto max-w-[1160px]">
        <div
          data-contact-reveal
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/70 uppercase">
            <AsteriskIcon className="spin-asterisk size-4 text-[#0f7a55]" />
            <span>START A CONVERSATION</span>
          </div>

          <div
            role="tablist"
            aria-label="Contact mode"
            className="inline-flex items-center gap-1 rounded-full border border-[#1d2b25]/15 bg-[#f3f0ea] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "brief"}
              onClick={() => {
                if (submitted) resetForm();
                setMode("brief");
                setSubmitted(false);
              }}
              className={`rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                mode === "brief"
                  ? "bg-[#1d2b25] text-[#f3f0ea]"
                  : "text-[#1d2b25]/70 hover:text-[#1d2b25]"
              }`}
            >
              PROJECT BRIEF
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "quick"}
              onClick={() => {
                if (submitted) resetForm();
                setMode("quick");
                setSubmitted(false);
              }}
              className={`rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                mode === "quick"
                  ? "bg-[#1d2b25] text-[#f3f0ea]"
                  : "text-[#1d2b25]/70 hover:text-[#1d2b25]"
              }`}
            >
              QUICK HELLO
            </button>
          </div>
        </div>

        {/* Monumental Single-Block Heading */}
        <div
          data-contact-reveal
          className="mt-6 border-b border-[#1d2b25]/15 pb-8 md:mt-8 md:pb-10"
        >
          <h1 className="display-type text-[clamp(3rem,13vw,6.25rem)]! leading-[0.88]! text-[#1d2b25] md:text-[110px]! xl:text-[148px]!">
            <span className="flex flex-wrap items-center gap-x-3 sm:gap-x-4">
              <span>SAY HELLO</span>
              <span
                className="inline-flex shrink-0 text-[#ff9ec4]"
                aria-hidden="true"
              >
                <AsteriskIcon className="spin-asterisk size-8 sm:size-12 md:size-16 lg:size-20" />
              </span>
            </span>
            <span className="block">
              LET&apos;S MAKE IT <span className="text-[#0f7a55]">BOLD.</span>
            </span>
          </h1>
        </div>

        {submitted ? (
          <div
            data-contact-reveal
            className="mt-10 rounded-[32px] bg-[#0f7a55] p-8 text-[#f3f0ea] md:mt-14 md:p-14"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#ff9ec4] px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25] uppercase">
              <span>●</span>
              <span>RECEIVED</span>
            </span>

            <h2 className="display-type mt-6 text-[clamp(2.5rem,10vw,5rem)]! leading-[0.9]! text-[#f3f0ea] md:text-[88px]!">
              WE&apos;RE ON IT,{" "}
              {(formData.name || "FRIEND").toUpperCase()}.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#f3f0ea]/85 md:text-lg">
              Thanks for reaching out. Your note is in our inbox — we&apos;ll
              get back to{" "}
              <span className="font-semibold text-[#ff9ec4]">
                {formData.email || "you"}
              </span>{" "}
              within 24 hours.
            </p>

            {(formData.scopes.length > 0 || formData.budget) && (
              <div className="mt-6 flex flex-wrap gap-2">
                {formData.scopes.map((scope) => (
                  <span
                    key={scope}
                    className="rounded-full bg-[#f3f0ea] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#1d2b25] uppercase"
                  >
                    {scope}
                  </span>
                ))}
                {formData.budget && (
                  <span className="rounded-full bg-[#ff9ec4] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#1d2b25] uppercase">
                    {formData.budget}
                  </span>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={resetForm}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f3f0ea] px-7 py-3 font-headline text-xl tracking-wider text-[#1d2b25] uppercase transition-colors hover:bg-[#ff9ec4]"
            >
              SEND ANOTHER NOTE
            </button>
          </div>
        ) : mode === "brief" ? (
          /* Mode A: Interactive Conversational Sentence Form */
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-10 md:mt-14 md:space-y-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
            >
              <label htmlFor="brief-website">Website</label>
              <input
                id="brief-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, website: e.target.value }))
                }
              />
            </div>
            {packageName && (
              <button
                type="button"
                aria-label={`Remove ${packageName} package`}
                onClick={() => setPackageName("")}
                className="mb-6 rounded-full bg-[#0f7a55] px-5 py-3 font-semibold text-[#f3f0ea]"
              >
                {packageName} package <span aria-hidden="true">×</span>
              </button>
            )}
            {/* Sentence 1: Identity */}
            <div
              data-contact-reveal
              className="text-[22px] leading-[1.55] font-medium tracking-[-0.015em] text-[#1d2b25] sm:text-[28px] md:text-[36px] lg:text-[42px] lg:leading-[1.45]"
            >
              <span>Hi Agats, I&apos;m </span>
              <input
                type="text"
                name="name"
                required
                aria-label="Your name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="your name"
                className="w-full border-b-2 border-[#1d2b25]/25 bg-transparent pb-0.5 font-semibold text-[#0f7a55] transition-colors placeholder:font-normal placeholder:text-[#1d2b25]/35 focus:border-[#0f7a55] focus:outline-none sm:w-[240px] md:w-[300px]"
              />
              <span> from </span>
              <input
                type="text"
                name="company"
                aria-label="Brand or studio"
                value={formData.company}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, company: e.target.value }))
                }
                placeholder="brand or studio"
                className="w-full border-b-2 border-[#1d2b25]/25 bg-transparent pb-0.5 font-semibold text-[#0f7a55] transition-colors placeholder:font-normal placeholder:text-[#1d2b25]/35 focus:border-[#0f7a55] focus:outline-none sm:w-[250px] md:w-[310px]"
              />
              <span>.</span>
            </div>

            {/* Sentence 2: Inline Scope Chips */}
            <div data-contact-reveal className="space-y-4">
              <p className="text-[22px] leading-[1.5] font-medium tracking-[-0.015em] text-[#1d2b25] sm:text-[28px] md:text-[36px] lg:text-[42px] lg:leading-[1.4]">
                We&apos;d love to craft
              </p>
              <div className="flex flex-wrap gap-2.5 md:gap-3">
                {PROJECT_SCOPES.map((scope) => {
                  const active = formData.scopes.includes(scope);
                  return (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => toggleScope(scope)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold tracking-wide transition-all duration-200 md:px-5 md:py-2 md:text-base ${
                        active
                          ? "border-[#0f7a55] bg-[#0f7a55] text-[#f3f0ea]"
                          : "border-[#1d2b25]/25 text-[#1d2b25]/75 hover:border-[#0f7a55] hover:text-[#0f7a55]"
                      }`}
                    >
                      {active && (
                        <span
                          className="inline-block size-2 rounded-full bg-[#ff9ec4]"
                          aria-hidden="true"
                        />
                      )}
                      <span>{scope}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sentence 3: Inline Budget Chips */}
            <div data-contact-reveal className="space-y-4">
              <p className="text-[22px] leading-[1.5] font-medium tracking-[-0.015em] text-[#1d2b25] sm:text-[28px] md:text-[36px] lg:text-[42px] lg:leading-[1.4]">
                With an estimated budget around
              </p>
              <div className="flex flex-wrap gap-2.5 md:gap-3">
                {BUDGET_TIERS.map((tier) => {
                  const active = formData.budget === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => selectBudget(tier)}
                      aria-pressed={active}
                      className={`rounded-full border px-4 py-1.5 text-sm font-semibold tracking-wide transition-all duration-200 md:px-5 md:py-2 md:text-base ${
                        active
                          ? "border-[#ff9ec4] bg-[#ff9ec4] text-[#1d2b25]"
                          : "border-[#1d2b25]/25 text-[#1d2b25]/75 hover:border-[#1d2b25]"
                      }`}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sentence 4: Project Story + Reach Back Email */}
            <div data-contact-reveal className="space-y-8">
              <div className="space-y-3">
                <label
                  htmlFor="brief-message"
                  className="block text-[22px] leading-[1.5] font-medium tracking-[-0.015em] text-[#1d2b25] sm:text-[28px] md:text-[36px] lg:text-[42px] lg:leading-[1.4]"
                >
                  Here&apos;s what we&apos;re building:
                </label>
                <textarea
                  id="brief-message"
                  name="message"
                  required
                  rows={2}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  placeholder="goals, timeline, or links..."
                  className="w-full resize-y border-b-2 border-[#1d2b25]/25 bg-transparent py-2 text-xl font-medium text-[#0f7a55] transition-colors placeholder:font-normal placeholder:text-[#1d2b25]/35 focus:border-[#0f7a55] focus:outline-none md:text-[26px]"
                />
              </div>

              <div className="text-[22px] leading-[1.55] font-medium tracking-[-0.015em] text-[#1d2b25] sm:text-[28px] md:text-[36px] lg:text-[42px] lg:leading-[1.45]">
                <span>Reach me back at </span>
                <input
                  type="email"
                  name="email"
                  required
                  aria-label="Your email address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@company.com"
                  className="w-full border-b-2 border-[#1d2b25]/25 bg-transparent pb-0.5 font-semibold text-[#0f7a55] transition-colors placeholder:font-normal placeholder:text-[#1d2b25]/35 focus:border-[#0f7a55] focus:outline-none sm:w-[300px] md:w-[380px]"
                />
                <span>.</span>
              </div>
            </div>

            {errorMessage && (
              <p className="rounded-xl border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-800">
                {errorMessage}
              </p>
            )}

            <div
              data-contact-reveal
              className="flex flex-wrap items-center justify-between gap-6 border-t border-[#1d2b25]/15 pt-8"
            >
              <div className="flex flex-col items-start gap-2.5">
                <button
                  type="submit"
                  disabled={submitting}
                  data-cursor="SEND"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0f7a55] py-2.5 pr-3 pl-7 font-headline text-xl tracking-wider text-[#f3f0ea] uppercase transition-colors duration-200 hover:bg-[#1d2b25] disabled:opacity-50"
                >
                  <span>{submitting ? "SENDING..." : "SEND IT OVER"}</span>
                <span
                  className="relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full bg-[#ff9ec4] text-[#1d2b25]"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-5 group-hover:-translate-y-5"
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
                    className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
                  >
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                </button>
                <p className="text-[11px] text-[#1d2b25]/60">
                  We only use your note to reply. Read our{" "}
                  <TransitionLink
                    href="/privacy/"
                    className="font-semibold text-[#0f7a55] underline underline-offset-2 hover:text-[#1d2b25]"
                  >
                    Privacy Policy
                  </TransitionLink>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor={copied ? "COPIED" : "COPY"}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    copied
                      ? "border-[#ff9ec4] bg-[#ff9ec4] text-[#1d2b25]"
                      : "border-[#1d2b25]/25 text-[#1d2b25]/80 hover:border-[#0f7a55] hover:text-[#0f7a55]"
                  }`}
                >
                  <span>
                    {copied ? "COPIED — TALK SOON!" : "agatsstudio@gmail.com"}
                  </span>
                </button>
                <span className="text-xs font-semibold tracking-[0.12em] text-[#1d2b25]/55 uppercase tabular-nums">
                  YOGYAKARTA · {studioTime || "WIB"}
                </span>
              </div>
            </div>
          </form>
        ) : (
          /* Mode B: Ultra-Minimal Direct Hello */
          <div data-contact-reveal className="mt-10 space-y-10 md:mt-14">
            <div>
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor={copied ? "COPIED" : "COPY"}
                className="group flex flex-col items-start gap-4 text-left focus:outline-none"
              >
                <span
                  className={`inline-flex items-center rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                    copied
                      ? "bg-[#ff9ec4] text-[#1d2b25]"
                      : "border border-[#1d2b25]/25 text-[#1d2b25]/70 group-hover:border-[#0f7a55] group-hover:text-[#0f7a55]"
                  }`}
                >
                  {copied ? "COPIED — TALK SOON!" : "CLICK TO COPY"}
                </span>
                <span className="display-type break-all text-[clamp(2.2rem,9.5vw,5.2rem)]! leading-none! text-[#0f7a55] transition-colors group-hover:text-[#1d2b25]">
                  agatsstudio@gmail.com
                </span>
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 items-end gap-6 border-t border-[#1d2b25]/15 pt-8 md:grid-cols-[1fr_1.4fr_auto]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none fixed -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="quick-website">Website</label>
                <input
                  id="quick-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      website: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="border-b-2 border-[#1d2b25]/25 pb-1 transition-colors focus-within:border-[#0f7a55]">
                <label
                  htmlFor="quick-email"
                  className="block text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/60 uppercase"
                >
                  YOUR EMAIL *
                </label>
                <input
                  id="quick-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="your@email.com"
                  className="w-full bg-transparent py-2.5 text-base font-medium text-[#0f7a55] placeholder:font-normal placeholder:text-[#1d2b25]/35 focus:outline-none md:text-lg"
                />
              </div>

              <div className="border-b-2 border-[#1d2b25]/25 pb-1 transition-colors focus-within:border-[#0f7a55]">
                <label
                  htmlFor="quick-message"
                  className="block text-[11px] font-semibold tracking-[0.14em] text-[#1d2b25]/60 uppercase"
                >
                  ONE-LINE MESSAGE *
                </label>
                <input
                  id="quick-message"
                  type="text"
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  placeholder="What are we creating together?"
                  className="w-full bg-transparent py-2.5 text-base font-medium text-[#0f7a55] placeholder:font-normal placeholder:text-[#1d2b25]/35 focus:outline-none md:text-lg"
                />
              </div>

              {errorMessage && (
                <p className="rounded-xl border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                data-cursor="SEND"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#1d2b25] px-7 font-headline text-xl tracking-wider text-[#f3f0ea] uppercase transition-colors hover:bg-[#0f7a55] disabled:opacity-50"
              >
                {submitting ? "SENDING..." : "SEND QUICK NOTE"}
              </button>
            </form>

            <p className="text-xs font-semibold tracking-[0.12em] text-[#1d2b25]/60 uppercase tabular-nums">
              Yogyakarta, Indonesia · {studioTime || "WIB"} · Replies within 24h
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
