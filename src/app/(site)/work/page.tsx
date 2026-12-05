import React from "react";
import type { Metadata } from "next";
import { getActiveProjects } from "@/lib/projects-repository";
import { WorkPageClient } from "@/components/WorkPageClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Selected brand systems, campaigns, and kinetic digital experiences crafted by Agats Studio.",
};

export default async function WorkPage() {
  const projects = await getActiveProjects();
  return <WorkPageClient projects={projects} />;
}
