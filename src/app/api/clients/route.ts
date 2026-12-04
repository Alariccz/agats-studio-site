import { NextResponse } from "next/server";
import { getActiveClients } from "@/lib/clients-repository";

export async function GET() {
  try {
    const clients = await getActiveClients();
    return NextResponse.json({ clients });
  } catch (error) {
    console.error("GET /api/clients error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar klien" },
      { status: 500 }
    );
  }
}
