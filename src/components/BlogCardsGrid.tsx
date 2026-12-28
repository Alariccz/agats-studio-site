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
}

export function BlogCardsGrid({
  posts,
  variant = "on-cream",
}: BlogCardsGridProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!gridRef.current) return;
    const reduced = prefersReducedMotion();
    const cards = gridRef.current.querySelectorAll("[data-blog-card]");
    if (!cards.length || reduced) return;

    const ctx = gsap.context(() => {
      // The start state applies now, before the cards scroll into view, so they never jump.
      gsap.fromTo(
        cards,
        { opacity: 0.25, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: DUR.base,
          stagger: STAGGER.card,
          ease: EASE_OUT,
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [posts]);

  const isOnBlue = variant === "on-blue";

  return (
    <div
      ref={gridRef}
      className={
        isOnBlue
          ? "no-scrollbar mt-10 flex snap-x snap-mandatory scroll-px-[var(--padding-x)] gap-4 overflow-x-auto px-[var(--padding-x)] pb-2 md:mx-auto md:mt-14 md:grid md:max-w-[1200px] md:grid-cols-3 md:gap-8 md:overflow-visible lg:gap-10"
          : "mt-10 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 md:mt-14 md:grid-cols-3 md:gap-x-8 md:gap-y-12"
      }
    >
      {posts.map((post) => (
        <article
          key={post.id}
          data-blog-card=""
          className={
            isOnBlue
              ? "w-[76%] shrink-0 snap-start sm:w-[48%] md:w-full"
              : "w-full"
          }
        >
          <TransitionLink
            href={`/blog/${post.slug}/`}
            data-cursor="READ"
            className="group block w-full text-left focus:outline-none"
          >
            <div
              className={`relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border md:rounded-[24px] ${
                isOnBlue ? "border-[#f3f0ea]/15" : "border-[#1d2b25]/12"
              }`}
            >
              <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                <PlaceholderArtwork
                  photo={post.photo}
                  palette={[post.palette[0], post.palette[1], "#F3F0EA"]}
                  variant="editorial"
                />
              </div>
            </div>

            <div className="mt-4 text-left">
              <p
                className={`text-[11px] font-semibold tracking-[0.12em] uppercase ${
                  isOnBlue ? "text-[#ff9ec4]" : "text-[#0f7a55]"
                }`}
              >
                {post.type} •{" "}
                {post.categories.map(categoryLabelEn).join(", ")}
              </p>
              <h3
                className={`mt-2 font-body text-[17px] leading-snug font-semibold md:text-[18px] ${
                  isOnBlue
                    ? "text-[#f3f0ea] group-hover:text-[#ff9ec4]"
                    : "text-[#1d2b25] group-hover:text-[#0f7a55]"
                } transition-colors duration-300`}
              >
                {post.title}
              </h3>
              <p
                className={`mt-2 text-xs ${
                  isOnBlue ? "text-[#f3f0ea]/65" : "text-[#1d2b25]/60"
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
