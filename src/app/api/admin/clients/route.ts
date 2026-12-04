import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { createClient, listClients } from "@/lib/clients-repository";
import { clientInputSchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const clients = await listClients(false);
    return NextResponse.json({ clients });
  } catch (error) {
    console.error("GET /api/admin/clients error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar klien" },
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
    const parsed = clientInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Data klien tidak valid",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const created = await createClient(parsed.data);
    revalidatePath("/");

    return NextResponse.json({ client: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/clients error:", error);
    return NextResponse.json(
      { error: "Gagal menambahkan klien baru" },
      { status: 500 }
    );
  }
}
