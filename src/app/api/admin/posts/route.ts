import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { createPost, listPosts } from "@/lib/posts-repository";
import { postInputSchema } from "@/lib/validation";
import type { PostContentType, PostStatus } from "@/db/schema";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = request.nextUrl;
    const typeParam = searchParams.get("type");
    const statusParam = searchParams.get("status");
    const contentType: PostContentType | "all" =
      typeParam === "article" || typeParam === "news" ? typeParam : "all";
    const status: PostStatus | "all" =
      statusParam === "draft" || statusParam === "published"
        ? statusParam
        : "all";
    const search = searchParams.get("search") || undefined;

    const posts = await listPosts({ contentType, status, search });
    return NextResponse.json({ posts });
  } catch (error) {
    console.error("GET /api/admin/posts error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar konten" },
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
    const parsed = postInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Data konten tidak valid",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const created = await createPost(parsed.data);

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ post: created }, { status: 201 });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "";
    if (msg === "SLUG_EXISTS" || msg.includes("duplicate key")) {
      return NextResponse.json(
        { error: "Slug sudah digunakan oleh konten lain" },
        { status: 409 }
      );
    }
    console.error("POST /api/admin/posts error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan konten baru" },
      { status: 500 }
    );
  }
}
