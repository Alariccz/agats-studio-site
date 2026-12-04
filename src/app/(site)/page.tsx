import React from "react";
import { getPublishedPosts } from "@/lib/posts-repository";
import { getActiveClients } from "@/lib/clients-repository";
import { HomePageClient } from "@/components/HomePageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [posts, clients] = await Promise.all([
    getPublishedPosts(),
    getActiveClients(),
  ]);
  return <HomePageClient latestPosts={posts.slice(0, 3)} clients={clients} />;
}
