import React, { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getActiveProjects,
  getProjectBySlug,
} from "@/lib/projects-repository";
import { ProjectDetailView } from "@/components/ProjectDetailView";

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return [];
}

const getCachedProject = cache(async (slug: string) =>
  getProjectBySlug(slug, false)
);

function resolveImageUrl(photo: string): string {
  if (/^https?:\/\//i.test(photo) || photo.startsWith("/") || photo.startsWith("data:")) {
    return photo;
  }
  return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1200&q=80`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getCachedProject(slug);
  if (!project) return { title: "Case study not found" };

  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
    openGraph: {
      type: "article",
      title: `${project.name} — Agats Studio Case Study`,
      description: project.summary,
      images: project.photo ? [{ url: resolveImageUrl(project.photo) }] : undefined,
    },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getCachedProject(slug);
  if (!project) notFound();

  const allProjects = await getActiveProjects();
  const related = allProjects.filter((p) => p.id !== project.id).slice(0, 2);

  return <ProjectDetailView project={project} related={related} />;
}
