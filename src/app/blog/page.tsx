"use client";

import React, { useEffect, useMemo, useState } from "react";
import { BLOG_POSTS, BlogPost, SITE_BRAND } from "@/lib/content";
import { AsteriskIcon, PlaceholderArtwork } from "@/components/Icons";
import { SplitHeading } from "@/components/SplitHeading";
import { BlogCardsGrid } from "@/components/BlogCardsGrid";

const CATEGORIES = ["All", "Marketing", "Digital Advertising", "Social Media", "AI"];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [featuredOpen, setFeaturedOpen] = useState<BlogPost | null>(null);

  const featuredPost = BLOG_POSTS[0];
  const olderPosts = useMemo(() => {
    const rest = BLOG_POSTS.slice(1);
    if (selectedCategory === "All") return rest;
    return rest.filter((p) => p.categories.includes(selectedCategory));
  }, [selectedCategory]);

  const displayedPosts = olderPosts.slice(0, visibleCount);
  const hasMore = visibleCount < olderPosts.length;

  useEffect(() => {
    if (!featuredOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFeaturedOpen(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [featuredOpen]);

  return (
    <section className="relative min-h-screen bg-[#f3f0ea] px-4 pt-[108px] pb-[48px] md:px-5 md:pt-[150px] md:pb-[120px]">
      <div className="mx-auto max-w-[1536px]">
        <div className="mb-6 text-xs leading-tight font-medium text-[#1d2b25]/80 md:text-sm">
          <p>{SITE_BRAND.taglineLine1}</p>
          <p>{SITE_BRAND.taglineLine2}</p>
        </div>

        {/* Asymmetric Editorial Journal Header */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#1d2b25]/15 pb-8 lg:flex-row lg:items-end">
          <SplitHeading
            lines={["STUDIO", "JOURNAL"]}
            className="display-type text-[clamp(3.2rem,14.5vw,6.25rem)]! text-[#1d2b25] md:text-[120px]! xl:text-[170px]!"
            fromColor="#9aa59f"
            toColor="#1d2b25"
          />

          <p className="max-w-md text-[15px] leading-relaxed text-[#1d2b25]/80 md:text-base lg:text-right">
            Notes from our studio table—on brand strategy, kinetic interfaces,
            and measurable creative craft.
          </p>
        </div>

        {/* Cohesive 2-column Editorial Featured Split Card */}
        <div className="mx-auto mt-10 grid max-w-[1380px] grid-cols-1 overflow-hidden rounded-[30px] bg-[#0f7a55] md:mt-14 lg:grid-cols-12">
          <a
            href={`#${featuredPost.id}`}
            onClick={(e) => {
              e.preventDefault();
              setFeaturedOpen(featuredPost);
            }}
            data-cursor="READ"
            className="group relative block aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[460px]"
          >
            <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
              <PlaceholderArtwork
                photo={featuredPost.photo}
                palette={[featuredPost.palette[0], featuredPost.palette[1], "#FF9EC4"]}
                label="FEATURED"
                sublabel={featuredPost.categories.join(" • ")}
                variant="editorial"
                duotoneOverlay
                lightText
              />
            </div>
          </a>

          <div className="flex flex-col justify-between p-7 text-[#f3f0ea] md:p-10 lg:col-span-5 lg:p-12">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#ff9ec4] uppercase">
                {featuredPost.type} • {featuredPost.categories.join(", ")} ·{" "}
                {featuredPost.date} · {featuredPost.readTime}
              </p>
              <h2 className="h2-type mt-4 leading-[0.95]! text-[#f3f0ea]">
                {featuredPost.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#f3f0ea]/90 md:text-base">
                {featuredPost.excerpt}
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setFeaturedOpen(featuredPost)}
                data-cursor="READ"
                className="group inline-flex items-center gap-2 rounded-full bg-[#ff9ec4] px-6 py-3 font-headline text-xl tracking-wider text-[#1d2b25] uppercase transition-colors duration-200 hover:bg-[#f3f0ea]"
              >
                <span>READ ARTICLE</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* All Stories + Horizontal Pill Filters */}
        <div className="mx-auto mt-14 max-w-[1380px] border-t border-[#1d2b25]/15 pt-10 md:mt-20 md:pt-12">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-center gap-1.5 text-[#1d2b25]">
              <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
              <h2 className="h3-type">ALL STORIES</h2>
            </div>

            <ul className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = category === selectedCategory;
                return (
                  <li key={category}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category);
                        setVisibleCount(6);
                      }}
                      className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide uppercase transition-colors md:text-[13px] ${
                        active
                          ? "bg-[#0f7a55] text-[#f3f0ea]"
                          : "border border-[#1d2b25]/25 text-[#1d2b25]/75 hover:border-[#0f7a55] hover:text-[#0f7a55]"
                      }`}
                    >
                      {category}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <BlogCardsGrid
            posts={displayedPosts}
            variant="on-cream"
            shape="arch"
          />

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 3)}
                data-cursor="MORE"
                className="font-headline text-2xl tracking-wider text-[#1d2b25] uppercase underline underline-offset-6 transition-colors hover:text-[#0f7a55]"
              >
                LOAD MORE
              </button>
            </div>
          )}
        </div>
      </div>

      {featuredOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={featuredOpen.title}
          onClick={() => setFeaturedOpen(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1d2b25]/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-[#f3f0ea] p-6 text-[#1d2b25] shadow-2xl md:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs font-semibold tracking-wider text-[#0f7a55] uppercase">
                {featuredOpen.categories.join(" • ")} — {featuredOpen.date} •{" "}
                {featuredOpen.readTime}
              </p>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setFeaturedOpen(null)}
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#1d2b25] text-sm text-[#f3f0ea] hover:bg-[#0f7a55]"
              >
                ✕
              </button>
            </div>
            <h2 className="h2-type mt-4 text-[#1d2b25]">{featuredOpen.title}</h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#1d2b25]/85 md:text-base">
              <p className="font-semibold text-[#1d2b25]">{featuredOpen.excerpt}</p>
              {featuredOpen.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
