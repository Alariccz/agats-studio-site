import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPostBySlug,
  getRelatedPublishedPosts,
} from "@/lib/posts-repository";
import { ArticleView } from "@/components/ArticleView";

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

const getCachedPost = cache(async (slug: string) => getPostBySlug(slug, false));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getCachedPost(slug);
  if (!post) return { title: "Article not found" };
  const canonicalPath = `/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: canonicalPath,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
      images: post.photo ? [{ url: post.photo }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.photo ? [post.photo] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getCachedPost(slug);
  if (!post) notFound();

  const related = await getRelatedPublishedPosts(post.slug, 3);
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/+$/, "");

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": post.contentType === "news" ? "NewsArticle" : "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.photo ? [post.photo] : undefined,
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Agats Studio",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand/agats-logo-dark.png`,
      },
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}/`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <ArticleView post={post} related={related} />
    </>
  );
}
