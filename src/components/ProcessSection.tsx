"use client";

import React, { useRef } from "react";
import { AsteriskIcon, LOGO_SPIRAL, LOGO_STEM } from "@/components/Icons";
import { useNearViewport } from "./useNearViewport";
import styles from "./ProcessSection.module.css";

const PINK = "#ff9ec4";
const EMERALD = "#0f7a55";
const FOREST = "#1d2b25";
const CREAM = "#f3f0ea";
const MINT = "#bfe0d0";
const LOGO = LOGO_SPIRAL + LOGO_STEM;

/** The half circles the logo spiral is made of: center x, radius, start angle. Center y is always 100. */
const ARCS = [
  [100, 13, 0],
  [113, 26, Math.PI],
  [100, 39, 0],
  [113, 52, Math.PI],
] as const;

/** A dot grid, split into the dots on the logo (in six waves) and the rest. */
const DOTS = (() => {
  const line: [number, number][] = [];
  for (const [cx, r, from] of ARCS) {
    for (let i = 0; i <= 40; i++) {
      const angle = from - (Math.PI * i) / 40;
      line.push([cx + r * Math.cos(angle), 100 + r * Math.sin(angle)]);
    }
  }
  for (let y = 61; y <= 152; y += 4) line.push([165, y]);

  let rest = "";
  const logo = ["", "", "", "", "", ""];
  for (let y = 14; y < 300; y += 17) {
    for (let x = 13; x < 400; x += 17) {
      const u = (x - 200) / 1.72 + 112;
      const v = (y - 150) / 1.72 + 104;
      const near = line.some(([a, b]) => Math.hypot(a - u, b - v) < 6.2);
      if (near) logo[Math.floor(((x + y) / 700) * 6)] += `M${x} ${y}h0`;
      else rest += `M${x} ${y}h0`;
    }
  }
  return { logo, rest };
})();

const HANDLES = [
  [113, 100],
  [87, 100],
  [139, 100],
  [61, 100],
  [165, 100],
  [165, 61],
  [165, 152],
];

/** Each piece of the logo, its color and where it slides in from. */
const PIECES = [
  ["M113 100 A13 13 0 0 0 87 100", PINK, 0, -70],
  ["M87 100 A26 26 0 0 0 139 100", CREAM, 0, 90],
  ["M139 100 A39 39 0 0 0 61 100", MINT, 0, -110],
  ["M61 100 A52 52 0 0 0 165 100", PINK, 0, 120],
  [LOGO_STEM, CREAM, 120, 0],
] as const;

const PRODUCTION_GRID =
  Array.from({ length: 12 }, (_, i) => `M${i * 34 + 13} 0V300`).join("") +
  Array.from({ length: 9 }, (_, i) => `M0 ${i * 34 + 14}H400`).join("");

const RAYS = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2;
  const at = (r: number) =>
    `${(200 + r * Math.cos(angle)).toFixed(1)} ${(150 + r * Math.sin(angle)).toFixed(1)}`;
  return `M${at(128)}L${at(300)}`;
}).join("");

const vars = (values: Record<string, string | number>) => values as React.CSSProperties;

function Art({ background, children }: { background: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={styles.art}
    >
      <rect width="400" height="300" fill={background} />
      {children}
    </svg>
  );
}

const STEPS = [
  {
    title: "Discovery",
    text: "We meet with you to understand your audience, agree on goals, and set the scope and timeline.",
    art: (
      <Art background={PINK}>
        <path d={DOTS.rest} stroke={EMERALD} strokeOpacity="0.34" strokeWidth="4.5" />
        {DOTS.logo.map((d, i) => (
          <path key={i} d={d} stroke={FOREST} strokeWidth="13" className={styles.dots} style={vars({ "--i": i })} />
        ))}
      </Art>
    ),
  },
  {
    title: "Design",
    text: "We sketch the structure and explore visual directions. Your feedback shapes the design we take into production.",
    art: (
      <Art background={MINT}>
        <g transform="translate(200 150) scale(1.95) translate(-112 -100)">
          <g stroke={EMERALD} strokeOpacity="0.4" strokeWidth="0.7">
            {ARCS.map(([cx, r]) => (
              <circle key={r} cx={cx} cy="100" r={r} />
            ))}
            <path d="M-20 100H250M100 0V200M113 0V200M165 0V200M-20 61H250M-20 152H250" />
          </g>
          <path d={LOGO} stroke={FOREST} strokeWidth="16" />
          <path d={LOGO} stroke={MINT} strokeWidth="13" />
          <path d={LOGO_SPIRAL} pathLength={100} stroke={PINK} strokeWidth="13" className={styles.draw} />
          <path d={LOGO_STEM} pathLength={100} stroke={PINK} strokeWidth="13" className={`${styles.draw} ${styles.stem}`} />
          {HANDLES.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x - 3.1} y={y - 3.1} width="6.2" height="6.2" rx="1" fill={CREAM} stroke={FOREST} strokeWidth="1.4" />
          ))}
        </g>
        <path d="M0 0L0 30L8 23L13 35L20 32L15 20L26 20Z" fill={FOREST} stroke={CREAM} strokeWidth="3" className={styles.cursor} />
      </Art>
    ),
  },
  {
    title: "Production",
    text: "We build the pages, create motion, and test the experience across phones and desktops.",
    art: (
      <Art background={EMERALD}>
        <path d={PRODUCTION_GRID} stroke={CREAM} strokeOpacity="0.12" strokeWidth="2" />
        <g transform="translate(200 150) scale(1.95) translate(-112 -100)" strokeWidth="14">
          <path d={LOGO} stroke={FOREST} strokeOpacity="0.28" />
          {PIECES.map(([d, color, x, y], i) => (
            <path key={d} d={d} stroke={color} className={styles.piece} style={vars({ "--i": i, "--from-x": `${x}px`, "--from-y": `${y}px` })} />
          ))}
        </g>
      </Art>
    ),
  },
  {
    title: "Delivery",
    text: "We review the final details with you, launch the site, and show your team how to keep it updated.",
    art: (
      <Art background={FOREST}>
        <path d={RAYS} stroke={EMERALD} strokeWidth="15" className={styles.rays} />
        <circle cx="200" cy="150" r="118" fill={PINK} />
        <g className={styles.seal}>
          <path d={LOGO} transform="translate(200 150) scale(1.32) translate(-112 -100)" stroke={FOREST} strokeWidth="14.5" />
        </g>
        <circle cx="318" cy="62" r="17" fill={CREAM} className={styles.spark} />
      </Art>
    ),
  },
];

/** Home: the Agats logo gets made in four steps, one for each step of the work. */
export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const near = useNearViewport(sectionRef);

  return (
    <section
      ref={sectionRef}
      className={`relative bg-[#f3f0ea] px-[var(--padding-x)] pt-6 pb-10 text-[#1d2b25] sm:py-16 md:py-24 ${near ? "" : styles.paused}`}
    >
      <h2 className="h3-type flex items-center gap-2">
        <AsteriskIcon className="spin-asterisk size-6 text-[#0f7a55]" />
        OUR PROCESS
      </h2>
      {/* Phones swipe through the steps; the next one peeks in from the side. */}
      <ol className="no-scrollbar -mx-[var(--padding-x)] mt-6 flex snap-x snap-mandatory scroll-px-[var(--padding-x)] gap-3.5 overflow-x-auto px-[var(--padding-x)] sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-10 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <li key={step.title} className="w-[76%] shrink-0 snap-start sm:w-auto">
            {step.art}
            <h3 className="mt-3.5 flex items-start gap-3 font-headline text-3xl uppercase sm:mt-5 sm:text-4xl md:text-5xl">
              <span className="text-xl text-[#0f7a55]">0{index + 1}</span>
              {step.title}
            </h3>
            <p className="mt-3 leading-relaxed max-sm:mt-1.5 max-sm:text-[15px] max-sm:leading-normal">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
