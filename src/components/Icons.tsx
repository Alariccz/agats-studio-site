"use client";

import React from "react";

/**
 * Agats lockup: spiral "a" (Asmat carving motif) + "agats." wordmark.
 * Strokes follow currentColor; the dot takes `accent` (pink on dark, emerald on cream).
 */
export function StudioWordmark({
  className = "h-7 w-auto",
  accent = "#ff9ec4",
}: {
  className?: string;
  accent?: string;
}) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 586 160" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
        <svg x="0" y="8" width="150" height="142" viewBox="40 40 140 132" overflow="visible">
          <path d="M113 100 A13 13 0 0 0 87 100 A26 26 0 0 0 139 100 A39 39 0 0 0 61 100 A52 52 0 0 0 165 100" />
          <path d="M165 61 V152" />
        </svg>
        <svg x="180" y="0" width="404" height="160" viewBox="-6 4 404 160" overflow="visible">
          <circle cx="40" cy="70" r="30" />
          <path d="M70 40 V100" />
          <circle cx="125" cy="70" r="30" />
          <path d="M155 40 V118 A30 30 0 0 1 125 148 A18 18 0 0 1 107 130 A9 9 0 0 1 116 121" />
          <circle cx="210" cy="70" r="30" />
          <path d="M240 40 V100" />
          <path d="M276 16 V84 A16 16 0 0 0 292 100 H298" />
          <path d="M262 42 H296" />
          <path d="M359 49 C352 37 322 37 320 54 C318 70 361 66 361 84 C361 103 328 106 317 92" />
          <circle cx="386" cy="98" r="9" fill={accent} stroke="none" />
        </svg>
      </g>
    </svg>
  );
}

export function AsteriskIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="14" strokeLinecap="round">
        <line x1="50" y1="10" x2="50" y2="90" />
        <line x1="10" y1="50" x2="90" y2="50" />
        <line x1="21.7" y1="21.7" x2="78.3" y2="78.3" />
        <line x1="78.3" y1="21.7" x2="21.7" y2="78.3" />
      </g>
    </svg>
  );
}

export function PinwheelIcon({ className = "size-20" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <path
          key={i}
          d="M60 60 C60 32, 76 14, 96 20 C84 36, 76 46, 60 60 Z"
          fill="currentColor"
          transform={`rotate(${i * 45} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="10" fill="currentColor" />
    </svg>
  );
}

export function ScallopedBlobShape({ className = "size-full" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 140 140"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M70 6 C80 6, 86 15, 95 19 C104 23, 115 21, 121 29 C127 37, 124 47, 128 56 C132 65, 138 73, 134 83 C130 93, 120 96, 115 105 C110 114, 108 124, 98 128 C88 132, 80 126, 70 128 C60 130, 52 136, 42 131 C32 126, 30 115, 23 107 C16 99, 7 94, 6 83 C5 72, 13 65, 16 55 C19 45, 15 35, 22 27 C29 19, 40 21, 49 16 C58 11, 60 6, 70 6 Z" />
    </svg>
  );
}

export function SpringCoilSvg({
  className = "h-[0.72em] w-auto",
  pathRef,
}: {
  className?: string;
  pathRef?: React.RefObject<SVGPathElement | null>;
}) {
  const loops = 9;
  const startX = 12;
  const step = 42;
  let d = `M ${startX} 76 C ${startX + 12} 96, ${startX + 34} 96, ${startX + 42} 76`;
  for (let i = 0; i < loops; i++) {
    const x = startX + 42 + i * step;
    d += ` C ${x + 14} 42, ${x - 2} 14, ${x - 16} 18 C ${x - 30} 22, ${x - 26} 86, ${x + 4} 92 C ${x + 28} 96, ${x + 42} 76, ${x + step} 76`;
  }
  const endX = startX + 42 + loops * step;
  d += ` C ${endX + 10} 76, ${endX + 18} 70, ${endX + 24} 64`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${endX + 36} 112`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d={d}
        stroke="#0f7a55"
        strokeWidth="9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RatingBadgeSvg({ className = "size-36 md:size-44" }: { className?: string }) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <div className="spin-badge absolute inset-0 text-[#ff9ec4]">
        <ScallopedBlobShape className="size-full text-[#ff9ec4]" />
        <svg
          viewBox="0 0 140 140"
          className="absolute inset-0 size-full"
          aria-hidden="true"
        >
          <defs>
            <path
              id="ratingBadgeCircle"
              d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
            />
          </defs>
          <text
            fill="#1d2b25"
            fontSize="9.2"
            fontFamily="var(--font-headline)"
            letterSpacing="2.1"
          >
            <textPath href="#ratingBadgeCircle" startOffset="0%">
              OVERALL CLIENT RATING SCORE • OVERALL CLIENT RATING SCORE •
            </textPath>
          </text>
        </svg>
      </div>
      <span className="relative z-10 font-headline text-5xl leading-none text-[#1d2b25] md:text-6xl">
        9.6
      </span>
    </div>
  );
}

/**
 * Service illustrations drawn from Agats itself:
 * - boardwalk: stilt house on a plank deck over the river ("kota di atas papan")
 * - spiral: Asmat carving spiral growing outward
 * - shield: Asmat shield with carved spirals, zigzag band, and chevrons
 */
export function ServiceSculpture({
  motif,
  className = "h-auto w-56 text-[#0f7a55] md:w-72 lg:w-80",
}: {
  motif: "boardwalk" | "spiral" | "shield";
  className?: string;
}) {
  const svgClass = className;

  if (motif === "spiral") {
    return (
      <svg viewBox="0 0 320 320" className={svgClass} fill="none" aria-hidden="true">
        <path
          d="M170 165 A22 22 0 0 0 126 165 A44 44 0 0 0 214 165 A66 66 0 0 0 82 165 A88 88 0 0 0 258 165 A110 110 0 0 0 38 165"
          stroke="currentColor"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <circle cx="282" cy="62" r="18" fill="#ff9ec4" />
      </svg>
    );
  }

  if (motif === "shield") {
    return (
      <svg viewBox="0 0 340 300" className={svgClass} fill="none" aria-hidden="true">
        <path d="M110 30 Q170 6 230 30 L224 276 Q170 292 116 276 Z" fill="currentColor" />
        <g stroke="#f3f0ea" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M137 84 A5 5 0 0 0 127 84 A10 10 0 0 0 147 84 A15 15 0 0 0 117 84 A20 20 0 0 0 157 84" />
          <path d="M137 84 A5 5 0 0 0 127 84 A10 10 0 0 0 147 84 A15 15 0 0 0 117 84 A20 20 0 0 0 157 84" transform="translate(340 0) scale(-1 1)" />
          <path d="M126 126 H214 M126 174 H214" />
          <path d="M128 140 L142 160 L156 140 L170 160 L184 140 L198 160 L212 140" />
          <path d="M140 252 L170 216 L200 252 M154 252 L170 234 L186 252" />
        </g>
        <circle cx="170" cy="44" r="8" fill="#ff9ec4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 340 300" className={svgClass} fill="none" aria-hidden="true">
      <circle cx="276" cy="58" r="20" fill="#ff9ec4" />
      <path d="M100 110 L170 42 L240 110 Z" fill="currentColor" />
      <rect x="116" y="104" width="108" height="64" fill="currentColor" />
      <rect x="156" y="124" width="28" height="44" rx="14" fill="#f3f0ea" />
      <rect x="54" y="166" width="232" height="20" rx="6" fill="currentColor" />
      <g fill="currentColor">
        <rect x="78" y="186" width="14" height="52" />
        <rect x="128" y="186" width="14" height="52" />
        <rect x="198" y="186" width="14" height="52" />
        <rect x="248" y="186" width="14" height="52" />
      </g>
      <g stroke="currentColor" strokeWidth="12" strokeLinecap="round">
        <path d="M40 246 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" />
        <path d="M70 276 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0" />
      </g>
    </svg>
  );
}

function buildArtworkDataUri(
  c1: string,
  c2: string,
  c3: string,
  variant: "editorial" | "portrait" | "project" | "culture"
): string {
  const shapes =
    variant === "portrait"
      ? `<circle cx="430" cy="150" r="140" fill="${c3}" opacity="0.45"/><rect x="140" y="250" width="320" height="360" rx="150" fill="${c2}" opacity="0.32"/><circle cx="300" cy="215" r="88" fill="${c2}" opacity="0.26"/><path d="M50 540 C170 420, 430 430, 550 540" stroke="${c3}" stroke-width="20" fill="none" opacity="0.5"/>`
      : variant === "project"
      ? `<circle cx="175" cy="175" r="165" fill="${c3}" opacity="0.45"/><circle cx="440" cy="390" r="190" fill="${c2}" opacity="0.22"/><rect x="115" y="220" width="370" height="160" rx="80" fill="#ffffff" opacity="0.48"/>`
      : variant === "culture"
      ? `<rect x="75" y="75" width="240" height="310" rx="120" fill="${c3}" opacity="0.42"/><circle cx="430" cy="360" r="160" fill="${c2}" opacity="0.24"/><circle cx="290" cy="240" r="90" fill="#ffffff" opacity="0.3"/>`
      : `<circle cx="155" cy="145" r="185" fill="${c1}" opacity="0.55"/><circle cx="455" cy="430" r="205" fill="${c2}" opacity="0.52"/><path d="M70 460 Q 300 210 530 395" stroke="#ffffff" stroke-width="24" fill="none" opacity="0.42" stroke-linecap="round"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="600" height="600" fill="url(#bg)"/>${shapes}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** Resolves full URLs / local uploads directly, or builds an Unsplash URL from a photo id. */
export function unsplashUrl(id: string, width = 1200) {
  if (/^https?:\/\//i.test(id) || id.startsWith("/") || id.startsWith("data:")) {
    return id;
  }
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export function PlaceholderArtwork({
  photo,
  palette = ["#E6EFEA", "#C4DDD1", "#0F7A55"],
  label,
  sublabel,
  variant = "editorial",
  duotoneOverlay = false,
  bottomOverlay = false,
  lightText = false,
  className = "size-full",
}: {
  photo?: string;
  palette?: string[];
  label?: string;
  sublabel?: string;
  variant?: "editorial" | "portrait" | "project" | "culture";
  duotoneOverlay?: boolean;
  bottomOverlay?: boolean;
  lightText?: boolean;
  className?: string;
}) {
  const [c1, c2 = "#C4DDD1", c3 = "#F3F0EA"] = palette;
  const src = photo ? unsplashUrl(photo) : buildArtworkDataUri(c1, c2, c3, variant);
  const light = lightText || Boolean(photo); // labels sit on a darkened photo

  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      <img
        src={src}
        alt={label ? `${label} placeholder visual` : "Agats placeholder visual"}
        className="absolute inset-0 size-full object-cover"
        loading="lazy"
      />

      {photo && (label || sublabel) && (
        <div className={bottomOverlay ? "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1d2b25]/50 via-[#1d2b25]/10 to-transparent" : "pointer-events-none absolute inset-0 bg-[#1d2b25]/35"} />
      )}

      {duotoneOverlay && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(145deg, rgba(15,122,85,0.36) 0%, rgba(255,158,196,0.34) 100%)",
            mixBlendMode: "multiply",
          }}
        />
      )}

      {(label || sublabel) && (
        <div className="relative z-10 flex size-full flex-col items-center justify-center p-6 text-center">
          {label && (
            <span
              className={`font-headline text-3xl tracking-wide md:text-5xl ${
                light ? "text-[#f3f0ea] drop-shadow-xs" : "text-[#1d2b25]"
              }`}
            >
              {label}
            </span>
          )}
          {sublabel && (
            <span
              className={`mt-2 rounded-full px-3 py-1 text-xs font-medium tracking-wider uppercase ${
                light
                  ? "bg-[#1d2b25]/55 text-[#f3f0ea]"
                  : "bg-[#f3f0ea]/80 text-[#1d2b25]"
              }`}
            >
              {sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function ClientLogoImg({ name, style }: { name: string; style: string }) {
  const decoration =
    style === "pill"
      ? `<rect x="6" y="10" width="168" height="44" rx="22" fill="none" stroke="#1d2b25" stroke-width="2.5"/>`
      : style === "bubble"
      ? `<rect x="10" y="10" width="160" height="42" rx="14" fill="#1d2b25"/>`
      : style === "arc"
      ? `<line x1="16" y1="14" x2="164" y2="14" stroke="#1d2b25" stroke-width="2.5"/><line x1="16" y1="50" x2="164" y2="50" stroke="#1d2b25" stroke-width="2.5"/>`
      : style === "box"
      ? `<rect x="12" y="12" width="156" height="40" fill="none" stroke="#1d2b25" stroke-width="2.5"/>`
      : style === "dot"
      ? `<circle cx="24" cy="32" r="6" fill="#1d2b25"/>`
      : `<line x1="24" y1="48" x2="156" y2="48" stroke="#1d2b25" stroke-width="2.5"/>`;

  const textFill = style === "bubble" ? "#f3f0ea" : "#1d2b25";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 64" width="180" height="64">${decoration}<text x="90" y="40" text-anchor="middle" fill="${textFill}" font-family="Arial, sans-serif" font-weight="700" font-size="20" letter-spacing="2">${name}</text></svg>`;
  const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return (
    <img
      src={uri}
      alt={`${name} partner logo`}
      width={180}
      height={64}
      className="h-11 w-auto opacity-75 grayscale transition-opacity duration-300 hover:opacity-100 md:h-13"
    />
  );
}
