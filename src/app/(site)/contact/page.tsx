"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_BRAND } from "@/lib/content";
import { DUR, EASE_OUT, prefersReducedMotion } from "@/lib/motion";
import { AsteriskIcon } from "@/components/Icons";

gsap.registerPlugin(ScrollTrigger);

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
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
    /* Exact padding matching capture/routes/contact/README.md: 160 16 32 16 mobile, 240 20 200 20 md+ */
    <section
      ref={sectionRef}
      className="relative min-h-[85vh] bg-[#f3f0ea] px-4 pt-[160px] pb-[32px] md:px-5 md:pt-[240px] md:pb-[200px]"
    >
      <div className="mx-auto max-w-[1536px]">
        <div className="absolute top-[80px] left-[var(--padding-x)] text-xs leading-tight font-medium text-[#1d2b25]/80 md:hidden">
          <p>{SITE_BRAND.taglineLine1}</p>
          <p>{SITE_BRAND.taglineLine2}</p>
        </div>

        {/* 2 columns at md (768px) and above */}
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div>
            <h1 className="display-type leading-[0.88]! text-[#1d2b25]">
              <span className="block">LET’S TIE</span>
              <span className="flex items-center gap-4">
                <span>IDEAS</span>
                <span ref={asteriskRef} className="inline-flex text-[#9aa59f]">
                  <AsteriskIcon className="size-16 sm:size-20 md:size-24 lg:size-28" />
                </span>
              </span>
              <span className="block">TOGETHER</span>
            </h1>
          </div>

          <div className="w-full max-w-2xl">
            {submitted ? (
              <div className="rounded-[24px] border border-[#1d2b25]/25 bg-white/75 p-8 md:p-10">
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
                    setFormData({ name: "", email: "", phone: "", message: "" });
                  }}
                  className="mt-6 font-headline text-xl tracking-wider text-[#0f7a55] uppercase underline underline-offset-4 hover:text-[#1d2b25]"
                >
                  SEND ANOTHER NOTE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 md:space-y-[36px]">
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
                    className="font-headline text-[26px] tracking-wider text-[#1d2b25] uppercase underline decoration-2 underline-offset-8 transition-colors hover:text-[#0f7a55] disabled:opacity-50"
                  >
                    {submitting ? "SENDING..." : "SEND"}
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
