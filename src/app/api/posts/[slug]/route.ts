import { NextResponse } from "next/server";
import { getPostBySlug } from "@/lib/posts-repository";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const post = await getPostBySlug(slug, false);
    if (!post) {
      return NextResponse.json(
        { error: "Artikel tidak ditemukan" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { post },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
        },
      }
    );
  } catch (error) {
    console.error("GET /api/posts/[slug] error:", error);
    return NextResponse.json(
      { error: "Gagal memuat artikel" },
      { status: 500 }
    );
  }
}
