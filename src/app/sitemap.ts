import type { MetadataRoute } from "next";
import { getPublishedPostSlugs } from "@/lib/posts-repository";
import { getActiveProjects, getProjectSlug } from "@/lib/projects-repository";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/+$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about/",
    "/work/",
    "/blog/",
    "/contact/",
    "/privacy/",
  ].map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified: new Date(),
    changeFrequency: route === "/blog/" || route === "/work/" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const [posts, projects] = await Promise.all([
    getPublishedPostSlugs(),
    getActiveProjects(),
  ]);

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: new Date(post.updatedAt || post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const workRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/work/${getProjectSlug(project)}/`,
    lastModified: new Date(project.updatedAt || new Date()),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...workRoutes, ...postRoutes];
}
