import React from "react";
import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/posts-repository";
import { BlogListClient } from "@/components/BlogListClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Journal & News",
  description:
    "Explore our latest articles, industry insights, and studio news from Agats.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  return <BlogListClient posts={posts} />;
}
