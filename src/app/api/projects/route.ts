import { NextResponse } from "next/server";
import { getActiveProjects } from "@/lib/projects-repository";

export async function GET() {
  try {
    const projects = await getActiveProjects();
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar portfolio" },
      { status: 500 }
    );
  }
}
