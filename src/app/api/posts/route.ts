import { NextResponse, type NextRequest } from "next/server";
import { getPublishedPostSummaries } from "@/lib/posts-repository";
import type { PostContentType } from "@/db/schema";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const typeParam = searchParams.get("type");
    const contentType: PostContentType | "all" =
      typeParam === "article" || typeParam === "news" ? typeParam : "all";
    const category = searchParams.get("category") || undefined;
    const search = searchParams.get("search") || undefined;

    const posts = await getPublishedPostSummaries({
      contentType,
      category,
      search,
    });
    return NextResponse.json(
      { posts },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
        },
      }
    );
  } catch (error) {
    console.error("GET /api/posts error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar artikel" },
      { status: 500 }
    );
  }
}
