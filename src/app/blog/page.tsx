"use client";

import React, { useMemo, useState } from "react";
import {
  BLOG_POSTS,
  categoryLabelEn,
  formatDateEn,
  readTimeEn,
  SITE_BRAND,
} from "@/lib/content";
import { PlaceholderArtwork } from "@/components/Icons";
import { SplitHeading } from "@/components/SplitHeading";
import { BlogCardsGrid } from "@/components/BlogCardsGrid";
import { TransitionLink } from "@/components/PageTransition";

const CATEGORIES = ["Semua", "Developer", "IT", "Bisnis", "Marketing"];

/** Filter values stay Indonesian; only the displayed label is English. */
const CATEGORY_LABEL_EN: Record<string, string> = {
  Semua: "All",
  Bisnis: "Business",
};

function categoryFilterLabel(category: string): string {
  return CATEGORY_LABEL_EN[category] ?? category;
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [visibleCount, setVisibleCount] = useState(6);

  const featuredPost = BLOG_POSTS[0];
  const olderPosts = useMemo(() => {
    // "Semua" keeps the featured post as the hero and lists the rest below.
    // A specific category lists every matching post, featured included,
    // so no category ever shows an empty grid.
    if (selectedCategory === "Semua") return BLOG_POSTS.slice(1);
    return BLOG_POSTS.filter((p) =>
      p.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  const displayedPosts = olderPosts.slice(0, visibleCount);
  const hasMore = visibleCount < olderPosts.length;

  return (
    /* Exact padding matching capture/routes/blog/README.md: 160 16 48 16 mobile, 160 20 120 20 md+ */
    <section className="relative min-h-screen bg-[#f3f0ea] px-4 pt-[160px] pb-[48px] md:px-5 md:pt-[160px] md:pb-[120px]">
      <div className="mx-auto max-w-[1536px]">
        <div className="absolute top-[80px] left-4 text-xs leading-tight font-medium text-[#1d2b25]/80 md:static md:mb-8 md:text-sm">
          <p>{SITE_BRAND.taglineLine1}</p>
          <p>{SITE_BRAND.taglineLine2}</p>
        </div>

        <div className="text-center">
          <SplitHeading
            lines={["KEEPING YOU IN THE LOOP"]}
            className="display-type text-[#1d2b25]"
            fromColor="#9aa59f"
            toColor="#1d2b25"
          />
        </div>

        {/* Featured post split hero */}
        <div className="mx-auto mt-6 grid max-w-[1380px] grid-cols-1 items-center gap-2 md:mt-14 md:gap-6 lg:grid-cols-12 lg:gap-4">
          <TransitionLink
            href={`/blog/${featuredPost.slug}/`}
            data-cursor="READ"
            className="group relative mx-auto block aspect-square w-full max-w-[560px] overflow-hidden rounded-full lg:col-span-7 lg:max-w-none lg:aspect-[16/10] lg:rounded-[300px]"
          >
            <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
              <PlaceholderArtwork
                photo={featuredPost.photo}
                palette={[featuredPost.palette[0], featuredPost.palette[1], "#FF9EC4"]}
                label="FEATURED"
                sublabel={featuredPost.categories
                  .map(categoryLabelEn)
                  .join(" • ")}
                variant="editorial"
                duotoneOverlay
                lightText
              />
            </div>
          </TransitionLink>

          <div className="flex flex-col items-center justify-center rounded-[40px] bg-[#0f7a55] px-7 py-7 text-center text-[#f3f0ea] lg:col-span-5 lg:aspect-square lg:rounded-full lg:p-12">
            <p className="text-xs text-[#f3f0ea]/85">
              {featuredPost.type} •{" "}
              {featuredPost.categories.map(categoryLabelEn).join(", ")}
            </p>
            <p className="mt-1.5 text-xs text-[#f3f0ea]/70">
              {formatDateEn(featuredPost.date)} •{" "}
              {readTimeEn(featuredPost.readingMinutes)}
            </p>
            <h2 className="h2-type mt-4 max-w-md leading-[0.95]! text-[#f3f0ea]">
              {featuredPost.title}
            </h2>
            <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-[#f3f0ea]/90">
              {featuredPost.excerpt}
            </p>
            <TransitionLink
              href={`/blog/${featuredPost.slug}/`}
              data-cursor="READ"
              className="mt-6 font-headline text-xl tracking-wider text-[#f3f0ea] uppercase underline underline-offset-6 transition-colors hover:text-[#ff9ec4]"
            >
              READ BLOG
            </TransitionLink>
          </div>
        </div>

        {/* Older posts + filter bar */}
        <div className="mx-auto mt-14 max-w-[1260px] md:mt-20 lg:mt-16">
          <h2 className="h2-type text-center text-[#1d2b25]/80">
            READ OUR OLDER POSTS
          </h2>

          <ul className="mt-[28px] flex flex-col items-center justify-center gap-2.5 text-[15px] md:flex-row md:gap-9">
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
                    className={`inline-flex items-center gap-2 transition-colors ${
                      active
                        ? "font-semibold text-[#0f7a55]"
                        : "text-[#1d2b25]/65 hover:text-[#1d2b25]"
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full ${
                        active ? "bg-[#0f7a55]" : "bg-[#1d2b25]/45"
                      }`}
                    />
                    {categoryFilterLabel(category)}
                  </button>
                </li>
              );
            })}
          </ul>

          <BlogCardsGrid
            posts={displayedPosts}
            variant="on-cream"
            shape="scallop"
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
    </section>
  );
}
