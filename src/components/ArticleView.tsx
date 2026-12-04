"use client";

import React, { useEffect, useState } from "react";
import {
  categoryLabelEn,
  formatDateEn,
  formatDateId,
  readTimeEn,
  type ArticleBlock,
  type BlogPost,
} from "@/lib/content";
import { PlaceholderArtwork } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";
import { BlogCardsGrid } from "@/components/BlogCardsGrid";
import { ArticleProgressBar } from "@/components/ArticleProgressBar";

type Lang = "en" | "id";

/** localStorage key for the reader's language choice. */
const LANG_KEY = "agats-journal-lang";

/** Render **bold** inline markup inside block text. */
function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-${i}`}>{part.slice(2, -2)}</strong>
      );
    }
    return (
      <React.Fragment key={`${keyPrefix}-${i}`}>{part}</React.Fragment>
    );
  });
}

function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <>
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "heading":
            return <h2 key={idx}>{renderInline(block.text, `h-${idx}`)}</h2>;
          case "paragraph":
            return <p key={idx}>{renderInline(block.text, `p-${idx}`)}</p>;
          case "list":
            return (
              <ul key={idx}>
                {block.items.map((item, i) => (
                  <li key={i}>{renderInline(item, `li-${idx}-${i}`)}</li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote key={idx}>
                {renderInline(block.text, `q-${idx}`)}
              </blockquote>
            );
          case "callout":
            return (
              <div key={idx} className="article-callout">
                {renderInline(block.text, `c-${idx}`)}
              </div>
            );
          case "stat":
            return (
              <div key={idx} className="article-stat">
                <span className="article-stat-value">{block.value}</span>
                <span className="article-stat-label">{block.label}</span>
              </div>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

export function ArticleView({
  post,
  related,
}: {
  post: BlogPost;
  related: BlogPost[];
}) {
  /* Default language is English. A saved choice is applied after mount so
     the server-rendered HTML always matches the first client render. */
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === "id" || saved === "en") setLang(saved);
    } catch {
      /* localStorage unavailable — stay on the English default. */
    }
  }, []);

  const changeLang = (next: Lang) => {
    setLang(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      /* localStorage unavailable — the choice just won't persist. */
    }
  };

  const isEn = lang === "en";
  const title = isEn ? post.title : post.titleId;
  const excerpt = isEn ? post.excerpt : post.excerptId;
  const blocks = isEn ? post.body : post.bodyId;
  const dateLabel = isEn ? formatDateEn(post.date) : formatDateId(post.date);
  const readLabel = isEn ? readTimeEn(post.readingMinutes) : post.readTime;

  return (
    <article className="article-fade-in relative min-h-screen bg-[#f3f0ea] px-4 pt-[140px] pb-[80px] text-[#1d2b25] md:px-5 md:pt-[160px] md:pb-[120px]">
      <ArticleProgressBar />

      <div className="mx-auto max-w-[1200px]">
        {/* Back to listing */}
        <TransitionLink
          href="/blog/"
          data-cursor="BACK"
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-[#1d2b25]/70 uppercase transition-colors hover:text-[#0f7a55]"
        >
          ← Back to Blog
        </TransitionLink>

        {/* Header */}
        <header className="mx-auto mt-10 max-w-[820px] text-center md:mt-14">
          <p className="inline-flex rounded-full bg-[#0f7a55] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#f3f0ea] uppercase">
            {post.categories.map(categoryLabelEn).join(" • ")}
          </p>
          <h1 className="h1-type mt-6 text-[#1d2b25]">{title}</h1>
          <p className="mx-auto mt-6 max-w-[640px] text-lg leading-relaxed text-[#1d2b25]/80 md:text-xl">
            {excerpt}
          </p>
          <p className="mt-6 text-sm font-medium tracking-wide text-[#1d2b25]/60">
            {isEn ? "By" : "Oleh"} {post.author} • {dateLabel} • {readLabel}
          </p>

          {/* Language toggle — English default, choice saved in localStorage */}
          <div
            className="mt-8 flex justify-center"
            role="group"
            aria-label="Article language / Bahasa artikel"
          >
            <div className="inline-flex rounded-full border-2 border-[#1d2b25]/15 bg-white/60 p-1">
              {(
                [
                  { code: "en", label: "English" },
                  { code: "id", label: "Bahasa Indonesia" },
                ] as { code: Lang; label: string }[]
              ).map(({ code, label }) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => changeLang(code)}
                    aria-pressed={active}
                    className={`rounded-full px-5 py-2 text-sm font-semibold tracking-wide transition-colors ${
                      active
                        ? "bg-[#0f7a55] text-[#f3f0ea]"
                        : "text-[#1d2b25]/60 hover:text-[#1d2b25]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Hero visual */}
        <div className="mx-auto mt-10 aspect-[16/9] w-full max-w-[920px] overflow-hidden rounded-[28px] md:mt-14">
          <PlaceholderArtwork
            photo={post.photo}
            palette={[post.palette[0], post.palette[1], "#FF9EC4"]}
            label={categoryLabelEn(post.categories[0]).toUpperCase()}
            sublabel={post.type}
            variant="editorial"
            duotoneOverlay
            lightText
          />
        </div>

        {/* Body — calm editorial column */}
        <div className="article-body mx-auto mt-12 md:mt-16">
          <ArticleBody blocks={blocks} />
        </div>

        {/* Sources */}
        <section className="mx-auto mt-16 max-w-[680px] border-t-2 border-[#1d2b25]/10 pt-10">
          <h2 className="h3-type text-[#1d2b25]">Sources</h2>
          <ul className="mt-4 space-y-2.5">
            {post.sources.map((url) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] leading-relaxed break-all text-[#0f7a55] underline underline-offset-4 transition-colors hover:text-[#1d2b25]"
                >
                  {url}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Author box */}
        <section className="mx-auto mt-12 flex max-w-[680px] flex-col items-start gap-3 rounded-[28px] bg-[#0f7a55] p-7 text-[#f3f0ea] md:p-9">
          <p className="text-xs font-semibold tracking-wider uppercase opacity-80">
            Written by
          </p>
          <p className="font-headline text-3xl tracking-wide uppercase md:text-4xl">
            {post.author}
          </p>
          <p className="text-[15px] leading-relaxed text-[#f3f0ea]/85">
            A member of the Agats team. Writing the Agats Journal on
            developers, IT, business, and marketing to help Indonesian MSMEs
            go digital.
          </p>
        </section>

        {/* Soft CTA */}
        <section className="mx-auto mt-12 max-w-[680px] rounded-[28px] bg-[#ff9ec4] p-8 text-center text-[#1d2b25] md:p-10">
          <p className="font-headline text-3xl leading-none tracking-wide uppercase md:text-4xl">
            Need a website like this?
          </p>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed">
            Tell us what your business needs — the Agats team is ready to
            help, from planning to launch.
          </p>
          <TransitionLink
            href="/contact/"
            data-cursor="BOND"
            className="mt-6 inline-flex rounded-full bg-[#1d2b25] px-7 py-3 text-sm font-semibold tracking-wider text-[#f3f0ea] uppercase transition-colors hover:bg-[#0f7a55]"
          >
            Contact Agats
          </TransitionLink>
        </section>

        {/* Related articles */}
        <section className="mt-20 md:mt-24">
          <h2 className="h2-type text-center text-[#1d2b25]/80">
            Read More
          </h2>
          <BlogCardsGrid
            posts={related}
            variant="on-cream"
            shape="arch"
          />
        </section>
      </div>
    </article>
  );
}
