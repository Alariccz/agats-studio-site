"use client";

import React, { useEffect, useState } from "react";
import {
  MONTAGE_CUT_MS,
  MONTAGE_INITIAL_HOLD_MS,
  prefersReducedMotion,
} from "@/lib/motion";
import { SiteImage } from "@/components/SiteImage";

interface MontageFrame {
  photo: string;
  title: string;
  subtitle: string;
  badge: string;
}

const MONTAGE_FRAMES: MontageFrame[] = [
  {
    photo: "photo-1787425490439-078c74dca822",
    title: "INSIDE AGATS",
    subtitle: "MULTIDISCIPLINARY TEAM",
    badge: "SCENE 01 / 04",
  },
  {
    photo: "photo-1643822308521-1da534425d82",
    title: "STRATEGY & CRAFT",
    subtitle: "BRAND & UI EXPLORATION",
    badge: "SCENE 02 / 04",
  },
  {
    photo: "photo-1586939972395-e6252c703f1b",
    title: "DESIGN PRECISION",
    subtitle: "BUILT TO MATTER",
    badge: "SCENE 03 / 04",
  },
  {
    photo: "photo-1543874768-af0b9c4090d5",
    title: "CLIENT PARTNERSHIP",
    subtitle: "AGATS · YOGYAKARTA",
    badge: "SCENE 04 / 04",
  },
];

export function HeroMontageVideo({
  className = "aspect-[4/3.6] rounded-[24px]",
}: {
  className?: string;
}) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [loadRest, setLoadRest] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    // The other scenes wait so the first picture gets the connection to itself.
    const restTimeout = window.setTimeout(() => setLoadRest(true), MONTAGE_INITIAL_HOLD_MS / 2);
    let intervalId: number | undefined;
    const startTimeout = window.setTimeout(() => {
      setSceneIdx((prev) => (prev + 1) % MONTAGE_FRAMES.length);
      intervalId = window.setInterval(() => {
        setSceneIdx((prev) => (prev + 1) % MONTAGE_FRAMES.length);
      }, MONTAGE_CUT_MS);
    }, MONTAGE_INITIAL_HOLD_MS);

    return () => {
      window.clearTimeout(restTimeout);
      window.clearTimeout(startTimeout);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  const currentFrame = MONTAGE_FRAMES[sceneIdx];

  return (
    <div
      role="region"
      aria-label="Agats Studio creative reel"
      className={`relative w-full overflow-hidden bg-[#1d2b25] shadow-sm ${className}`}
    >
      {MONTAGE_FRAMES.slice(0, loadRest ? undefined : 1).map((frame, idx) => (
        <SiteImage
          key={frame.photo}
          photo={frame.photo}
          sizes="(min-width: 1024px) 66vw, 100vw"
          fetchPriority={idx === 0 ? "high" : "low"}
          alt={frame.title}
          className="absolute inset-0 size-full object-cover transition-opacity duration-500 ease-out"
          style={{ opacity: idx === sceneIdx ? 1 : 0 }}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1d2b25]/75 via-[#1d2b25]/20 to-[#1d2b25]/10" />

      <div className="pointer-events-none absolute top-4 left-1/2 z-10 -translate-x-1/2 sm:top-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#1d2b25]/85 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#f3f0ea] uppercase shadow-sm backdrop-blur-xs">
          <span className="size-1.5 rounded-full bg-[#ff9ec4]" aria-hidden="true" />
          <span className="tabular-nums">{currentFrame.badge}</span>
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-5 bottom-5 z-10 flex flex-wrap items-end justify-between gap-4 sm:inset-x-7 sm:bottom-6">
        <div>
          <span className="inline-block rounded-full bg-[#f3f0ea]/90 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#1d2b25] uppercase">
            {currentFrame.subtitle}
          </span>
          <p className="mt-2 font-headline text-4xl leading-none tracking-wide text-[#f3f0ea] drop-shadow-xs md:text-5xl">
            {currentFrame.title}
          </p>
        </div>

        <div
          className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-[#1d2b25]/70 px-2.5 py-2 backdrop-blur-xs"
          role="tablist"
          aria-label="Reel scenes"
        >
          {MONTAGE_FRAMES.map((frame, idx) => {
            const active = idx === sceneIdx;
            return (
              <button
                key={frame.photo}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${frame.title}`}
                onClick={() => setSceneIdx(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active
                    ? "w-6 bg-[#ff9ec4]"
                    : "w-2 bg-[#f3f0ea]/45 hover:bg-[#f3f0ea]/80"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
