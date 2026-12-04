"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_BRAND } from "@/lib/content";
import { DUR, EASE_OUT, prefersReducedMotion } from "@/lib/motion";
import { AsteriskIcon } from "@/components/Icons";

gsap.registerPlugin(ScrollTrigger);

const PROJECT_SCOPES = [
  "Brand Identity",
  "Motion & Web",
  "Campaign & Growth",
  "Full Retainer",
] as const;

export default function ContactPage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const asteriskRef = useRef<HTMLSpanElement | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    scopes: [] as string[],
  });

  useEffect(() => {
    if (!sectionRef.current || !asteriskRef.current) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        asteriskRef.current,
        reduced
          ? { color: "#9aa59f", opacity: 0.4 }
          : { color: "#9aa59f", rotate: 0, opacity: 0.4 },
        {
          color: "#0f7a55",
          rotate: reduced ? 0 : 90,
          opacity: 1,
          duration: DUR.slow,
          ease: EASE_OUT,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    const scopePrefix =
      formData.scopes.length > 0
        ? `[Scope: ${formData.scopes.join(", ")}]\n\n`
        : "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: `${scopePrefix}${formData.message}`,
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

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[85vh] bg-[#f3f0ea] px-4 pt-[108px] pb-[48px] md:px-5 md:pt-[180px] md:pb-[160px]"
    >
      <div className="mx-auto max-w-[1536px]">
        <div className="mb-6 text-xs leading-tight font-medium text-[#1d2b25]/80 md:hidden">
          <p>{SITE_BRAND.taglineLine1}</p>
          <p>{SITE_BRAND.taglineLine2}</p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div>
            <h1 className="display-type text-[clamp(2.9rem,13.5vw,6.25rem)]! leading-[0.88]! text-[#1d2b25] md:text-[120px]! xl:text-[170px]!">
              <span className="block">START</span>
              <span className="flex items-center gap-4">
                <span>SOMETHING</span>
                <span ref={asteriskRef} className="inline-flex text-[#9aa59f]">
                  <AsteriskIcon className="size-10 sm:size-16 md:size-22 lg:size-26" />
                </span>
              </span>
              <span className="block text-[#0f7a55]">BOLD</span>
            </h1>

            <div className="mt-8 max-w-md space-y-2 border-t border-[#1d2b25]/15 pt-6">
              <p className="text-xs font-semibold tracking-wider text-[#1d2b25]/60 uppercase">
                DIRECT STUDIO LINE
              </p>
              <a
                href="mailto:hello@agats.studio"
                className="block font-headline text-2xl tracking-wide text-[#0f7a55] uppercase transition-colors hover:text-[#1d2b25] md:text-3xl"
              >
                hello@agats.studio
              </a>
              <p className="text-sm text-[#1d2b25]/75">
                Asmat, South Papua — Working Worldwide
              </p>
            </div>
          </div>

          <div className="w-full max-w-2xl">
            {submitted ? (
              <div className="rounded-[28px] border border-[#1d2b25]/20 bg-white/75 p-8 md:p-10">
                <p className="text-xs font-semibold tracking-widest text-[#0f7a55] uppercase">
                  MESSAGE RECEIVED
                </p>
                <h2 className="h2-type mt-3 text-[#1d2b25]">
                  THANKS FOR REACHING OUT, {formData.name || "FRIEND"}.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#1d2b25]/85 md:text-base">
                  Your note is in our inbox. We&apos;ll review your brief and
                  reply with next steps shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      message: "",
                      scopes: [],
                    });
                  }}
                  className="mt-6 font-headline text-xl tracking-wider text-[#0f7a55] uppercase underline underline-offset-4 hover:text-[#1d2b25]"
                >
                  SEND ANOTHER NOTE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-[32px]">
                <div className="space-y-3">
                  <p className="text-[15px] font-medium text-[#1d2b25]">
                    What are we building together?
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_SCOPES.map((scope) => {
                      const active = formData.scopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => toggleScope(scope)}
                          aria-pressed={active}
                          className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide uppercase transition-colors md:text-[13px] ${
                            active
                              ? "bg-[#0f7a55] text-[#f3f0ea]"
                              : "border border-[#1d2b25]/30 text-[#1d2b25]/80 hover:border-[#0f7a55] hover:text-[#0f7a55]"
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-[10px]">
                  <label
                    htmlFor="contact-name"
                    className="block text-[15px] font-medium text-[#1d2b25]"
                  >
                    Name &amp; Surname*
                  </label>
                  <div className="underline-field border border-[#1d2b25]/45">
                    <input
                      id="contact-name"
                      name="firstlastname"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Enter your name and surname"
                      className="w-full bg-transparent px-4 py-3 text-[16px] text-[#1d2b25] placeholder:text-[#1d2b25]/45 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-[10px]">
                  <label
                    htmlFor="contact-email"
                    className="block text-[15px] font-medium text-[#1d2b25]"
                  >
                    Email*
                  </label>
                  <div className="underline-field border border-[#1d2b25]/45">
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="Enter your Email address"
                      className="w-full bg-transparent px-4 py-3 text-[16px] text-[#1d2b25] placeholder:text-[#1d2b25]/45 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-[10px]">
                  <label
                    htmlFor="contact-phone"
                    className="block text-[15px] font-medium text-[#1d2b25]"
                  >
                    Phone*
                  </label>
                  <div className="underline-field border border-[#1d2b25]/45">
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="Enter your phone number"
                      className="w-full bg-transparent px-4 py-3 text-[16px] text-[#1d2b25] placeholder:text-[#1d2b25]/45 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-[10px]">
                  <label
                    htmlFor="contact-message"
                    className="block text-[15px] font-medium text-[#1d2b25]"
                  >
                    Message*
                  </label>
                  <div className="underline-field border border-[#1d2b25]/45">
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Enter your message"
                      className="w-full resize-y bg-transparent px-4 py-3 text-[16px] text-[#1d2b25] placeholder:text-[#1d2b25]/45 focus:outline-none"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <p className="rounded-xl border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {errorMessage}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    data-cursor="SEND"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#1d2b25] px-8 py-4 font-headline text-xl tracking-wider text-[#f3f0ea] uppercase transition-colors duration-200 hover:bg-[#0f7a55] disabled:opacity-50"
                  >
                    <span>{submitting ? "SENDING..." : "SEND INQUIRY"}</span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
