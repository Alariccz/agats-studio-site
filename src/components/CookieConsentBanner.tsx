"use client";

import React, { useEffect, useState } from "react";
import { TransitionLink } from "@/components/PageTransition";

const STORAGE_KEY = "agats-cookie-consent";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage restrictions in private browsing
    }
  }, []);

  const acknowledge = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "acknowledged");
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Privacy notice"
      className="fixed inset-x-0 bottom-0 z-30 border border-[#1d2b25]/60 bg-[#f3f0ea] p-4 text-[#1d2b25] shadow-lg md:inset-x-auto md:right-5 md:bottom-5 md:w-[400px] md:p-6"
    >
      <div className="mb-2.5 text-[#0f7a55] md:mb-3.5" aria-hidden="true">
        <svg viewBox="0 0 40 40" className="size-8 md:size-9" fill="none">
          <path
            d="M21 5C12.7 5 6 11.7 6 20C6 28.3 12.7 35 21 35C29.3 35 36 28.3 36 20C36 18.6 35.8 17.3 35.4 16.1C33.1 16.5 30.8 15.2 30.1 13C27.9 12.6 26.2 10.8 26.1 8.5C24.4 6.3 22.8 5 21 5Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="15" r="1.8" fill="currentColor" />
          <circle cx="23" cy="18" r="1.6" fill="currentColor" />
          <circle cx="14" cy="24" r="1.8" fill="currentColor" />
          <circle cx="22" cy="27" r="1.8" fill="currentColor" />
          <circle cx="28" cy="23" r="1.5" fill="currentColor" />
        </svg>
      </div>

      <h3 className="font-body text-[14px] font-medium text-[#1d2b25] md:text-[15px]">
        No Tracking Cookies Here
      </h3>

      <p className="mt-1.5 text-[12px] leading-[1.45] text-[#1d2b25]/80 md:mt-2 md:text-[13px] md:leading-[1.5]">
        We do not use analytics, advertising, or third-party tracking cookies.
        Only essential browser storage is used to remember this notice, and
        personal details are collected solely when you submit our contact form.{" "}
        <TransitionLink
          href="/privacy/"
          onClick={acknowledge}
          className="font-semibold text-[#0f7a55] underline underline-offset-2 hover:text-[#1d2b25]"
        >
          Read our Privacy Policy
        </TransitionLink>
        .
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={acknowledge}
          className="flex-1 bg-[#1d2b25] px-4 py-2.5 text-center text-[13px] font-medium text-[#f3f0ea] transition-colors hover:bg-[#0f7a55]"
        >
          Understood
        </button>
        <TransitionLink
          href="/privacy/"
          onClick={acknowledge}
          className="border border-[#1d2b25]/60 bg-transparent px-4 py-2.5 text-center text-[13px] font-medium text-[#1d2b25] transition-colors hover:border-[#0f7a55] hover:text-[#0f7a55]"
        >
          Privacy Policy
        </TransitionLink>
      </div>
    </aside>
  );
}
