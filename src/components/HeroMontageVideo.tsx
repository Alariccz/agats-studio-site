"use client";

import React, { useEffect, useState } from "react";
import {
  MONTAGE_CUT_MS,
  MONTAGE_INITIAL_HOLD_MS,
  prefersReducedMotion,
} from "@/lib/motion";
import { unsplashUrl } from "@/components/Icons";

interface MontageFrame {
  photo: string; // Unsplash dummy photo id, swap for the real reel later
  title: string;
  subtitle: string;
  badge: string;
}

const MONTAGE_FRAMES: MontageFrame[] = [
  { photo: "photo-1603201667141-5a2d4c673378", title: "AGATS REEL 01", subtitle: "STRATEGY & CRAFT", badge: "SCENE 01 / 05" },
  { photo: "photo-1628494391268-c9935bc384d5", title: "MOTION LAB 02", subtitle: "INTERACTIVE SYSTEMS", badge: "SCENE 02 / 05" },
  { photo: "photo-1790861286837-3580e5c91683", title: "WORKSHOP 03", subtitle: "RAPID PROTOTYPES", badge: "SCENE 03 / 05" },
  { photo: "photo-1762430187249-fe08df17185c", title: "CAMPAIGN 04", subtitle: "BRAND STORYTELLING", badge: "SCENE 04 / 05" },
  { photo: "photo-1758691737584-a8f17fb34475", title: "LAUNCH DAY 05", subtitle: "AGATS • PAPUA", badge: "SCENE 05 / 05" },
];

/** Photo montage with hard cuts between scenes (all frames stay mounted so cuts are instant). */
export function HeroMontageVideo({
  className = "aspect-[4/3.6] rounded-[24px]",
}: {
  className?: string;
}) {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let intervalId: number | undefined;
    const startTimeout = window.setTimeout(() => {
      setSceneIdx((prev) => (prev + 1) % MONTAGE_FRAMES.length);
      intervalId = window.setInterval(() => {
        setSceneIdx((prev) => (prev + 1) % MONTAGE_FRAMES.length);
      }, MONTAGE_CUT_MS);
    }, MONTAGE_INITIAL_HOLD_MS);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  const currentFrame = MONTAGE_FRAMES[sceneIdx];

  return (
    <div
      role="img"
      aria-label="Agats reel placeholder montage"
      className={`relative w-full overflow-hidden bg-[#1d2b25] shadow-sm ${className}`}
    >
      {MONTAGE_FRAMES.map((frame, idx) => (
        <img
          key={frame.photo}
          src={unsplashUrl(frame.photo, 1400)}
          alt=""
          className="absolute inset-0 size-full object-cover"
          style={{ opacity: idx === sceneIdx ? 1 : 0 }}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-[#1d2b25]/30" />

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <span className="absolute top-5 left-5 rounded-full bg-[#1d2b25]/80 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#f3f0ea] uppercase">
          {currentFrame.badge}
        </span>
        <span className="font-headline text-4xl tracking-wide text-[#f3f0ea] drop-shadow-xs md:text-5xl">
          {currentFrame.title}
        </span>
        <span className="mt-2 rounded-full bg-[#f3f0ea]/85 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#1d2b25] uppercase">
          {currentFrame.subtitle}
        </span>
      </div>
    </div>
  );
}
