"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  DELAY,
  DUR,
  EASE_OUT,
  HERO_CHAR_COLORS,
  HERO_CHAR_OFFSET_Y,
  STAGGER,
  getCharTilt,
  prefersReducedMotion,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface SplitHeadingProps {
  lines: string[];
  as?: "h1" | "h2";
  variant?: "hero" | "default";
  className?: string;
  fromColor?: string;
  toColor?: string;
  triggerOnScroll?: boolean;
  suffix?: React.ReactNode;
}

export function SplitHeading({
  lines,
  as = "h1",
  variant = "default",
  className = "display-type",
  fromColor = HERO_CHAR_COLORS.from,
  toColor = HERO_CHAR_COLORS.to,
  triggerOnScroll = false,
  suffix,
}: SplitHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const reduced = prefersReducedMotion();
    const chars = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>("[data-split-char]")
    );
    if (!chars.length) return;

    const isHero = variant === "hero";
    const duration = isHero ? DUR.heroChar : DUR.base;
    const stagger = isHero ? STAGGER.heroChar : STAGGER.char;
    const delay = isHero ? DELAY.heroStart : DELAY.none;

    const ctx = gsap.context(() => {
      const fromVars: gsap.TweenVars = reduced
        ? { opacity: 0.15, color: fromColor }
        : isHero
        ? {
            opacity: 0.15,
            y: HERO_CHAR_OFFSET_Y,
            rotation: (idx: number) => getCharTilt(idx),
            color: fromColor,
          }
        : {
            opacity: 0.2,
            y: 30,
            color: fromColor,
          };

      const toVars: gsap.TweenVars = {
        opacity: 1,
        y: 0,
        rotation: 0,
        color: toColor,
        duration,
        delay,
        stagger,
        ease: EASE_OUT,
        ...(triggerOnScroll
          ? {
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 85%",
                once: true,
              },
            }
          : {}),
      };

      gsap.fromTo(chars, fromVars, toVars);
    }, containerRef);

    return () => ctx.revert();
  }, [fromColor, toColor, triggerOnScroll, variant]);

  const Tag = as;

  return (
    <Tag ref={containerRef} className={className} aria-label={lines.join(" ")}>
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        const isLastLine = lineIdx === lines.length - 1;
        return (
          <span key={lineIdx} className="block">
            {words.map((word, wordIdx) => {
              const attachSuffix =
                isLastLine && wordIdx === words.length - 1 && suffix;
              return (
                <React.Fragment key={`${lineIdx}-${wordIdx}`}>
                  <span className="inline-flex items-center whitespace-nowrap">
                    {word.split("").map((char, charIdx) => (
                      <span
                        key={`${lineIdx}-${wordIdx}-${charIdx}`}
                        data-split-char=""
                        aria-hidden="true"
                        className="inline-block will-change-transform"
                      >
                        {char}
                      </span>
                    ))}
                    {attachSuffix ? (
                      <span className="ml-3 inline-flex shrink-0 align-middle">
                        {suffix}
                      </span>
                    ) : null}
                  </span>
                  {wordIdx < words.length - 1 ? (
                    <span aria-hidden="true">{" "}</span>
                  ) : null}
                </React.Fragment>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
