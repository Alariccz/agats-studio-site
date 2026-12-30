/* Shared motion timings, easings, and stagger presets. */

export const EASE_OUT = "power3.out";
export const EASE_IO = "power2.inOut";
export const EASE_HEADER = "power2.out";
export const EASE_PINWHEEL_IN = "back.out(1.7)";
export const EASE_LINEAR = "none";

export const DUR = {
  navHover: 0.15,
  fast: 0.4,
  headerToggle: 0.4,
  heroChar: 0.5,
  menu: 0.6,
  quote: 0.6,
  base: 0.8,
} as const;

export const STAGGER_CHAR = 0.03;

export const STAGGER = {
  char: STAGGER_CHAR,
  heroChar: 0.06,
  menu: 0.08,
  card: 0.12,
  item: 0.06,
} as const;

export const DELAY = {
  none: 0,
  heroStart: 0.1,
} as const;

export const HERO_CHAR_OFFSET_Y = "0.35em";
export const HERO_CHAR_COLORS = {
  from: "#9AA59F",
  to: "#1D2B25",
} as const;

export const CURSOR_LERP = 0.15;
export const QUOTE_INTERVAL_MS = 5000;
export const MONTAGE_CUT_MS = 3000;
export const MONTAGE_INITIAL_HOLD_MS = 4500;

export const MANIFESTO_TIMELINE = {
  waveStartOffset: "42%",
  waveEndOffset: "-70%",
  waveSlideDur: 0.65,
  waveFadeAt: 0.56,
  waveFadeDur: 0.12,
  statementInAt: 0.66,
  statementInDur: 0.18,
  statementHoldDur: 0.16,
  statementOffsetY: 50,
} as const;

/** The section is shorter on phones, so the statement follows the wave without an empty gap. */
export const MANIFESTO_TIMELINE_PHONE = {
  ...MANIFESTO_TIMELINE,
  waveSlideDur: 0.8,
  statementInAt: 0.48,
  statementInDur: 0.2,
  statementHoldDur: 0.32,
} as const;

// Deterministic per-character tilt so SSR hydration matches client animation.
const CHAR_TILTS = [-9, 7, -5, 10, -8, 4, 9, -10, 6, -4, 8, -7, 5, -9, 10, -6];

export function getCharTilt(index: number): number {
  return CHAR_TILTS[index % CHAR_TILTS.length];
}

// Memory is reported in GiB and isn't exposed by every mobile browser.
export function isLimitedMobile(): boolean {
  if (typeof window === "undefined" || !window.matchMedia("(pointer: coarse)").matches) return false;
  const { deviceMemory, hardwareConcurrency } = navigator as Navigator & { deviceMemory?: number };
  return (deviceMemory !== undefined && deviceMemory <= 4) || hardwareConcurrency <= 4;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return isLimitedMobile() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
