import React from "react";
import { getPublishedPostSummaries } from "@/lib/posts-repository";
import { getActiveClients } from "@/lib/clients-repository";
import { getActiveProjects } from "@/lib/projects-repository";
import { HomePageClient } from "@/components/HomePageClient";

export const revalidate = 3600;

export default async function HomePage() {
  const [posts, clients, projects] = await Promise.all([
    getPublishedPostSummaries({ limit: 3 }),
    getActiveClients(),
    getActiveProjects(),
  ]);
  return (
    <HomePageClient
      latestPosts={posts}
      clients={clients}
      projects={projects}
    />
  );
}
