"use client";

import React, { useState } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PageTransitionProvider } from "@/components/PageTransition";
import { CustomCursor } from "@/components/CustomCursor";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { StudioPreloader } from "@/components/studio-hero/StudioPreloader";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <SmoothScrollProvider>
      <PageTransitionProvider>
        {showPreloader && (
          <StudioPreloader onRevealComplete={() => setShowPreloader(false)} />
        )}
        <CustomCursor />
        <SiteHeader />
        <main data-page-content="true">{children}</main>
        <SiteFooter />
        <CookieConsentBanner />
      </PageTransitionProvider>
    </SmoothScrollProvider>
  );
}
