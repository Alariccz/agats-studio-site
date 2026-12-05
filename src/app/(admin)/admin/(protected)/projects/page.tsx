import React from "react";
import { listProjects } from "@/lib/projects-repository";
import { ProjectsManagerClient } from "@/components/admin/ProjectsManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await listProjects(false);
  return <ProjectsManagerClient initialProjects={projects} />;
}
