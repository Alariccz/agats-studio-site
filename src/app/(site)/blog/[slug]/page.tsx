import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPostBySlug,
  getPublishedPostSlugs,
  getRelatedPublishedPosts,
} from "@/lib/posts-repository";
import { ArticleView } from "@/components/ArticleView";

export const revalidate = 3600;
export const dynamicParams = true;

const getCachedPost = cache(async (slug: string) => getPostBySlug(slug, false));

export async function generateStaticParams() {
  try {
    const slugs = await getPublishedPostSlugs();
    return slugs.map((item) => ({ slug: item.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getCachedPost(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
      images: post.photo ? [{ url: post.photo }] : undefined,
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

  return <ArticleView post={post} related={related} />;
}
