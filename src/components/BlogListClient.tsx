"use client";

import React, { useMemo, useState } from "react";
import {
  categoryLabelEn,
  formatDateEn,
  readTimeEn,
  SITE_BRAND,
} from "@/lib/content";
import type { ManagedPost } from "@/lib/posts-repository";
import { AsteriskIcon, PlaceholderArtwork } from "@/components/Icons";
import { SplitHeading } from "@/components/SplitHeading";
import { BlogCardsGrid } from "@/components/BlogCardsGrid";
import { TransitionLink } from "@/components/PageTransition";

const CATEGORIES = ["Semua", "Developer", "IT", "Bisnis", "Marketing"];

const CATEGORY_LABEL_EN: Record<string, string> = {
  Semua: "All",
  Bisnis: "Business",
};

function categoryFilterLabel(category: string): string {
  return CATEGORY_LABEL_EN[category] ?? category;
}

type TypeFilter = "all" | "article" | "news";

export function BlogListClient({ posts }: { posts: ManagedPost[] }) {
  const [selectedType, setSelectedType] = useState<TypeFilter>("all");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const featuredPost = posts[0];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const hasFilter =
      selectedType !== "all" || selectedCategory !== "Semua" || q.length > 0;

    const base = hasFilter ? posts : posts.slice(1);

    return base.filter((p) => {
      if (selectedType !== "all" && p.contentType !== selectedType) {
        return false;
      }
      if (
        selectedCategory !== "Semua" &&
        !p.categories.includes(selectedCategory)
      ) {
        return false;
      }
      if (q) {
        const hay = `${p.title} ${p.titleId} ${p.excerpt} ${p.excerptId} ${p.author}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, selectedType, selectedCategory, searchQuery]);

  const displayedPosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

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
        {featuredPost && (
          <div className="mx-auto mt-10 grid max-w-[1380px] grid-cols-1 overflow-hidden rounded-[30px] bg-[#0f7a55] md:mt-14 lg:grid-cols-12">
            <TransitionLink
              href={`/blog/${featuredPost.slug}/`}
              data-cursor="READ"
              className="group relative block aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[460px]"
            >
              <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                <PlaceholderArtwork
                  photo={featuredPost.photo}
                  palette={[
                    featuredPost.palette[0],
                    featuredPost.palette[1],
                    "#FF9EC4",
                  ]}
                  label={featuredPost.contentType === "news" ? "NEWS" : "FEATURED"}
                  sublabel={featuredPost.categories
                    .map(categoryLabelEn)
                    .join(" • ")}
                  variant="editorial"
                  duotoneOverlay
                  lightText
                />
              </div>
            </TransitionLink>

            <div className="flex flex-col justify-between p-7 text-[#f3f0ea] md:p-10 lg:col-span-5 lg:p-12">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#ff9ec4] uppercase">
                  {featuredPost.type} •{" "}
                  {featuredPost.categories.map(categoryLabelEn).join(", ")} ·{" "}
                  {formatDateEn(featuredPost.date)} ·{" "}
                  {readTimeEn(featuredPost.readingMinutes)}
                </p>
                <h2 className="h2-type mt-4 leading-[0.95]! text-[#f3f0ea]">
                  {featuredPost.title}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#f3f0ea]/90 md:text-base">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="mt-8">
                <TransitionLink
                  href={`/blog/${featuredPost.slug}/`}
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
                </TransitionLink>
              </div>
            </div>
          </div>
        )}

        {/* All Stories + Type Toggle + Search + Horizontal Pill Filters */}
        <div className="mx-auto mt-14 max-w-[1380px] border-t border-[#1d2b25]/15 pt-10 md:mt-20 md:pt-12">
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-1.5 text-[#1d2b25]">
              <AsteriskIcon className="spin-asterisk size-5 text-[#0f7a55] md:size-6" />
              <h2 className="h3-type">ALL STORIES</h2>
            </div>

            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
              <div className="inline-flex rounded-full border border-[#1d2b25]/20 bg-white/60 p-1">
                {(
                  [
                    { key: "all", label: "All" },
                    { key: "article", label: "Articles" },
                    { key: "news", label: "News" },
                  ] as const
                ).map((item) => {
                  const active = selectedType === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        setSelectedType(item.key);
                        setVisibleCount(6);
                      }}
                      className={`rounded-full px-3.5 py-1 text-xs font-medium tracking-wide uppercase transition-colors ${
                        active
                          ? "bg-[#1d2b25] text-[#f3f0ea]"
                          : "text-[#1d2b25]/70 hover:text-[#1d2b25]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(6);
                }}
                placeholder="Search articles or news..."
                className="w-full rounded-full border border-[#1d2b25]/20 bg-white/70 px-4 py-1.5 text-sm text-[#1d2b25] placeholder:text-[#1d2b25]/45 focus:border-[#0f7a55] focus:outline-none sm:w-56"
              />
            </div>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2">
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
                    {categoryFilterLabel(category)}
                  </button>
                </li>
              );
            })}
          </ul>

          {displayedPosts.length > 0 ? (
            <BlogCardsGrid
              posts={displayedPosts}
              variant="on-cream"
              shape="arch"
            />
          ) : (
            <div className="mt-12 rounded-[24px] border border-[#1d2b25]/15 bg-white/60 px-6 py-12 text-center">
              <p className="text-base text-[#1d2b25]/70">
                No articles or news match your current filter.
              </p>
            </div>
          )}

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
    </section>
  );
}
