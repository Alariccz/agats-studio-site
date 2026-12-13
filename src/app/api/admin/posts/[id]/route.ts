import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import {
  deletePost,
  getPostById,
  updatePost,
} from "@/lib/posts-repository";
import { postUpdateSchema } from "@/lib/validation";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const post = await getPostById(id);
    if (!post) {
      return NextResponse.json(
        { error: "Konten tidak ditemukan" },
        { status: 404 }
      );
    }
    return NextResponse.json({ post });
  } catch (error) {
    console.error("GET /api/admin/posts/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memuat konten" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = postUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Data pembaruan tidak valid",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const existing = await getPostById(id);
    const updated = await updatePost(id, parsed.data);
    if (!updated) {
      return NextResponse.json(
        { error: "Konten tidak ditemukan" },
        { status: 404 }
      );
    }

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${updated.slug}`);
    if (existing && existing.slug !== updated.slug) {
      revalidatePath(`/blog/${existing.slug}`);
    }
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ post: updated });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "";
    if (msg === "SLUG_EXISTS" || msg.includes("duplicate key")) {
      return NextResponse.json(
        { error: "Slug sudah digunakan oleh konten lain" },
        { status: 409 }
      );
    }
    console.error("PATCH /api/admin/posts/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui konten" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const existing = await getPostById(id);
    if (!existing) {
      return NextResponse.json(
        { error: "Konten tidak ditemukan" },
        { status: 404 }
      );
    }

    await deletePost(id);

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${existing.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/posts/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus konten" },
      { status: 500 }
    );
  }
}
