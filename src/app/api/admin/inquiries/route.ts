import { NextResponse, type NextRequest } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listInquiries } from "@/lib/inquiries-repository";
import type { InquiryStatus } from "@/db/schema";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const statusParam = request.nextUrl.searchParams.get("status");
    const status: InquiryStatus | "all" =
      statusParam === "new" ||
      statusParam === "replied" ||
      statusParam === "archived"
        ? statusParam
        : "all";

    const inquiries = await listInquiries(status);
    return NextResponse.json({ inquiries });
  } catch (error) {
    console.error("GET /api/admin/inquiries error:", error);
    return NextResponse.json(
      { error: "Gagal memuat pesan masuk" },
      { status: 500 }
    );
  }
}
