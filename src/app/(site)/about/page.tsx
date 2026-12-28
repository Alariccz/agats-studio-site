import React from "react";
import { getActiveProjects } from "@/lib/projects-repository";
import { AboutPageClient } from "@/components/AboutPageClient";

export const revalidate = 3600;

export default async function AboutPage() {
  return <AboutPageClient projects={await getActiveProjects()} />;
}
