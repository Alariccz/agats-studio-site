"use client";

import React from "react";
import { usePageTransition } from "@/components/PageTransition";
import StickerSlapFooter, {
  ScriptText,
  starPath,
  type StickerSpec,
} from "@/components/ui/sticker-slap-footer";

const AGATS_CREAM = "#f3f0ea";
const AGATS_EMERALD = "#0f7a55";
const AGATS_PINK = "#ff9ec4";
const AGATS_INK = "#1d2b25";

function DieCutShell({
  clipId,
  gradId,
  shape,
  children,
}: {
  clipId: string;
  gradId: string;
  shape: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <svg viewBox="-6 -6 132 132" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clipId}>{shape}</clipPath>
        <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
          <stop offset=".35" stopColor="#f3f0ea" stopOpacity="0" />
          <stop offset=".5" stopColor="#f3f0ea" stopOpacity=".5" />
          <stop offset=".65" stopColor="#f3f0ea" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g
        fill={AGATS_CREAM}
        stroke={AGATS_CREAM}
        strokeWidth="11"
        strokeLinejoin="round"
      >
        {shape}
      </g>
      {children}
      <g clipPath={`url(#${clipId})`}>
        <g transform="rotate(20 60 60)">
          <rect
            className="ssf-sheen"
            x="-30"
            y="-30"
            width="180"
            height="180"
            fill={`url(#${gradId})`}
          />
        </g>
      </g>
    </svg>
  );
}

const BURST_PATH = starPath(13, 54, 39, 60, 60, 0.2, 4);
const INNER_BURST_PATH = starPath(13, 44, 33, 60, 60, 0.2, 4);
const BUBBLE_PATH =
  "M24 22H96A14 14 0 0 1 110 36V70A14 14 0 0 1 96 84H56L34 102L38 84H24A14 14 0 0 1 10 70V36A14 14 0 0 1 24 22Z";
const HEART_PATH =
  "M60 100C22 76 10 56 18 38C26 20 50 18 60 38C70 18 94 20 102 38C110 56 98 76 60 100Z";
const sparklePath = (cx: number, cy: number, r: number) =>
  `M${cx} ${cy - r}Q${cx} ${cy} ${cx + r} ${cy}Q${cx} ${cy} ${cx} ${cy + r}Q${cx} ${cy} ${cx - r} ${cy}Q${cx} ${cy} ${cx} ${cy - r}Z`;

const AGATS_STICKERS: StickerSpec[] = [
  {
    label: "Bold pink starburst sticker",
    x: 10,
    y: 56,
    size: 13.5,
    rotate: -12,
    node: (
      <DieCutShell
        clipId="agats-st-1-c"
        gradId="agats-st-1-g"
        shape={<path d={BURST_PATH} />}
      >
        <path d={BURST_PATH} fill={AGATS_PINK} />
        <path d={INNER_BURST_PATH} fill={AGATS_CREAM} opacity="0.28" />
        <ScriptText
          text="bold"
          cx={60}
          cy={58}
          w={62}
          color={AGATS_INK}
          stroke={3.4}
        />
      </DieCutShell>
    ),
  },
  {
    label: "Asmat spiral emerald sticker",
    x: 27,
    y: 22,
    size: 12.5,
    rotate: 9,
    node: (
      <DieCutShell
        clipId="agats-st-2-c"
        gradId="agats-st-2-g"
        shape={<rect x="14" y="14" width="92" height="92" rx="28" />}
      >
        <rect
          x="14"
          y="14"
          width="92"
          height="92"
          rx="28"
          fill={AGATS_EMERALD}
        />
        <rect
          x="22"
          y="22"
          width="76"
          height="76"
          rx="22"
          fill="none"
          stroke={AGATS_CREAM}
          strokeWidth="2.5"
          opacity="0.35"
        />
        <path
          d="M60 60m0-5a5 5 0 1 1-5 5a10 10 0 1 1 10 10a16 16 0 1 1-16-16a22 22 0 1 1 22 22"
          fill="none"
          stroke={AGATS_CREAM}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <circle cx="84" cy="36" r="5" fill={AGATS_PINK} />
      </DieCutShell>
    ),
  },
  {
    label: "Hi speech bubble sticker",
    x: 44,
    y: 58,
    size: 12,
    rotate: -8,
    node: (
      <DieCutShell
        clipId="agats-st-3-c"
        gradId="agats-st-3-g"
        shape={<path d={BUBBLE_PATH} />}
      >
        <path d={BUBBLE_PATH} fill={AGATS_INK} />
        <ScriptText
          text="hi!"
          cx={60}
          cy={53}
          w={46}
          color={AGATS_PINK}
          stroke={3.6}
        />
      </DieCutShell>
    ),
  },
  {
    label: "Smiley sticker",
    x: 60,
    y: 18,
    size: 13.5,
    rotate: 11,
    node: (
      <DieCutShell
        clipId="agats-st-4-c"
        gradId="agats-st-4-g"
        shape={<circle cx="60" cy="60" r="50" />}
      >
        <circle cx="60" cy="60" r="50" fill={AGATS_PINK} />
        <circle
          cx="60"
          cy="60"
          r="40"
          fill="none"
          stroke={AGATS_INK}
          strokeWidth="2.8"
          opacity="0.22"
        />
        <ellipse cx="47" cy="50" rx="4.2" ry="7.5" fill={AGATS_INK} />
        <ellipse cx="73" cy="50" rx="4.2" ry="7.5" fill={AGATS_INK} />
        <path
          d="M36 66Q60 92 84 66M32 63L39 69M88 63L81 69"
          fill="none"
          stroke={AGATS_INK}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </DieCutShell>
    ),
  },
  {
    label: "Agats asterisk badge sticker",
    x: 75,
    y: 34,
    size: 11.5,
    rotate: -10,
    node: (
      <DieCutShell
        clipId="agats-st-5-c"
        gradId="agats-st-5-g"
        shape={<circle cx="60" cy="60" r="48" />}
      >
        <circle cx="60" cy="60" r="48" fill={AGATS_CREAM} />
        <g stroke={AGATS_EMERALD} strokeWidth="9" strokeLinecap="round">
          <line x1="60" y1="26" x2="60" y2="94" />
          <line x1="26" y1="60" x2="94" y2="60" />
          <line x1="36" y1="36" x2="84" y2="84" />
          <line x1="84" y1="36" x2="36" y2="84" />
        </g>
        <circle cx="60" cy="60" r="10" fill={AGATS_PINK} />
      </DieCutShell>
    ),
  },
  {
    label: "Heart sticker",
    x: 91,
    y: 26,
    size: 12.5,
    rotate: 12,
    node: (
      <DieCutShell
        clipId="agats-st-6-c"
        gradId="agats-st-6-g"
        shape={
          <>
            <path d={HEART_PATH} />
            <path d={sparklePath(100, 20, 14)} />
            <path d={sparklePath(18, 92, 10)} />
          </>
        }
      >
        <path d={HEART_PATH} fill={AGATS_PINK} />
        <path
          d="M30 42Q32 30 45 29"
          fill="none"
          stroke={AGATS_CREAM}
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path d={sparklePath(100, 20, 14)} fill={AGATS_INK} />
        <path d={sparklePath(18, 92, 10)} fill={AGATS_EMERALD} />
      </DieCutShell>
    ),
  },
];

export function SiteFooter() {
  const { navigateTo } = usePageTransition();

  return (
    <StickerSlapFooter
      onNavigate={navigateTo}
      wordmark="agats."
      wordmarkStyle="agats"
      homeHref="/"
      navLabel="work"
      navHref="/work/"
      chatHref="/contact/"
      chatLabel="start a project"
      jobsLabel="open roles"
      jobs={[
        { title: "motion designer", href: "/about/" },
        { title: "brand strategist", href: "/about/" },
        { title: "creative developer", href: "/about/" },
      ]}
      officeLabel="studio"
      address={["yogyakarta, indonesia", "working worldwide"]}
      mapLabel="inside agats"
      mapHref="/about/"
      contactLabel="contact"
      email="agatsstudio@gmail.com"
      copiedLabel="copied, talk soon!"
      note="*[ah-gahts] noun ● Studio — connected craft & bold motion DNA."
      socials={[
        { kind: "instagram", href: "https://www.instagram.com/agatsstudio/", label: "Instagram" },
        { kind: "tiktok", href: "https://www.tiktok.com/@agats.studio?lang=id-ID", label: "TikTok" },
        { kind: "linkedin", href: "https://www.linkedin.com/in/agats-studio-9347b1454/", label: "LinkedIn" },
      ]}
      stickers={AGATS_STICKERS}
      credits={[
        { role: "studio", name: "Agats — Creative & Digital Studio" },
        { role: "disciplines", name: "strategy, identity & kinetic web" },
        { role: "copyright", name: "© 2026 Agats. All rights reserved." },
      ]}
      legalLabel="privacy"
      legalHref="/privacy/"
      height="clamp(640px, 88svh, 920px)"
      wordmarkMaxHeight="44svh"
      paper={AGATS_CREAM}
      panel={AGATS_EMERALD}
      ink={AGATS_INK}
      cream={AGATS_CREAM}
      accent={AGATS_PINK}
      fontSans="var(--font-mulish), 'Mulish', ui-sans-serif, system-ui, sans-serif"
    />
  );
}
