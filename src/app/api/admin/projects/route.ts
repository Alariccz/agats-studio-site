import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { createProject, listProjects } from "@/lib/projects-repository";
import { projectInputSchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const projects = await listProjects(false);
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("GET /api/admin/projects error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar portfolio" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = projectInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Data proyek tidak valid",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const created = await createProject(parsed.data);
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/work");
    revalidatePath("/work/[slug]", "page");
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ project: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/projects error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan proyek baru" },
      { status: 500 }
    );
  }
}
