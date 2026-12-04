import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { deleteClient, updateClient } from "@/lib/clients-repository";
import { clientUpdateSchema } from "@/lib/validation";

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
    const parsed = clientUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data tidak valid" },
        { status: 400 }
      );
    }

    const updated = await updateClient(id, parsed.data);
    if (!updated) {
      return NextResponse.json(
        { error: "Klien tidak ditemukan" },
        { status: 404 }
      );
    }

    revalidatePath("/");
    return NextResponse.json({ client: updated });
  } catch (error) {
    console.error("PATCH /api/admin/clients/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui klien" },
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
    const ok = await deleteClient(id);
    if (!ok) {
      return NextResponse.json(
        { error: "Klien tidak ditemukan" },
        { status: 404 }
      );
    }

    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/clients/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus klien" },
      { status: 500 }
    );
  }
}
