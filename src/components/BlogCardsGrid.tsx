"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BlogPost,
  categoryLabelEn,
  formatDateEn,
  readTimeEn,
} from "@/lib/content";
import { DUR, EASE_OUT, STAGGER, prefersReducedMotion } from "@/lib/motion";
import { PlaceholderArtwork } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

interface BlogCardsGridProps {
  posts: BlogPost[];
  variant?: "on-blue" | "on-cream";
  shape?: "arch" | "scallop";
}

export function BlogCardsGrid({
  posts,
  variant = "on-cream",
  shape = "arch",
}: BlogCardsGridProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  // Cards remain naturally visible (opacity 1) before scroll so full-page captures never see blank areas;
  // ScrollTrigger onEnter plays the crisp stagger lift reveal for scrolling visitors
  useEffect(() => {
    if (!gridRef.current) return;
    const reduced = prefersReducedMotion();
    const cards = gridRef.current.querySelectorAll("[data-blog-card]");
    if (!cards.length || reduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: gridRef.current,
        start: "top 88%",
        once: true,
        onEnter: () => {
          gsap.fromTo(
            cards,
            { opacity: 0.25, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: DUR.base,
              stagger: STAGGER.card,
              ease: EASE_OUT,
            }
          );
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, [posts]);

  const isOnBlue = variant === "on-blue";

  return (
    <div
      ref={gridRef}
      className={
        isOnBlue
          ? "no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--padding-x)] pb-2 md:mx-auto md:mt-14 md:grid md:max-w-[1200px] md:grid-cols-3 md:gap-12 md:overflow-visible lg:gap-16"
          : "mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-14 md:grid-cols-3 md:gap-x-10 md:gap-y-14"
      }
    >
      {posts.map((post) => (
        <article
          key={post.id}
          data-blog-card=""
          className={
            isOnBlue
              ? "w-[72%] shrink-0 snap-start sm:w-[46%] md:w-full"
              : "w-full"
          }
        >
          <TransitionLink
            href={`/blog/${post.slug}/`}
            data-cursor="READ"
            className="group block w-full text-left focus:outline-none"
          >
            <div
              className={`relative aspect-[4/4.3] w-full overflow-hidden ${
                shape === "arch" ? "arch-card-shape" : "scallop-mask"
              }`}
            >
              <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                <PlaceholderArtwork
                  photo={post.photo}
                  palette={[post.palette[0], post.palette[1], "#F3F0EA"]}
                  sublabel={categoryLabelEn(post.categories[0])}
                  variant="editorial"
                  duotoneOverlay
                  lightText
                />
              </div>
            </div>

            <div className="mt-4 text-center">
              <p
                className={`text-xs ${
                  isOnBlue ? "text-[#f3f0ea]/80" : "text-[#1d2b25]/70"
                }`}
              >
                {post.type} •{" "}
                {post.categories.map(categoryLabelEn).join(", ")}
              </p>
              <h3
                className={`mt-2 font-body text-[16px] font-semibold leading-snug md:text-[18px] ${
                  isOnBlue
                    ? "text-[#f3f0ea] group-hover:text-[#ff9ec4]"
                    : "text-[#1d2b25] group-hover:text-[#0f7a55]"
                } transition-colors duration-300`}
              >
                {post.title}
              </h3>
              <p
                className={`mt-2 text-xs ${
                  isOnBlue ? "text-[#f3f0ea]/60" : "text-[#1d2b25]/55"
                }`}
              >
                {formatDateEn(post.date)} • {readTimeEn(post.readingMinutes)}
              </p>
            </div>
          </TransitionLink>
        </article>
      ))}
    </div>
  );
}
