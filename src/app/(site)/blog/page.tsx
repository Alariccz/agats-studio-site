import React from "react";
import type { Metadata } from "next";
import { getPublishedPostSummaries } from "@/lib/posts-repository";
import { BlogListClient } from "@/components/BlogListClient";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Journal & News",
  description:
    "Explore our latest articles, industry insights, and studio news from Agats.",
};

export default async function BlogPage() {
  const posts = await getPublishedPostSummaries();
  return <BlogListClient posts={posts} />;
}
