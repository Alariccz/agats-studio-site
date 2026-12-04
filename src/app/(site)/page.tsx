import React from "react";
import { getPublishedPosts } from "@/lib/posts-repository";
import { HomePageClient } from "@/components/HomePageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const posts = await getPublishedPosts();
  return <HomePageClient latestPosts={posts.slice(0, 3)} />;
}
