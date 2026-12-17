import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { getAdminSession } from "@/lib/auth";
import { detectImageType } from "@/lib/image-magic";
import { hasR2Config, uploadToR2 } from "@/lib/r2";

const MAX_BYTES = 5 * 1024 * 1024; // 5MB

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File gambar tidak ditemukan" },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Ukuran gambar harus antara 1 byte hingga 5 MB" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const detected = detectImageType(buffer);

    if (!detected) {
      return NextResponse.json(
        { error: "File bukan gambar valid (JPG, PNG, WebP, AVIF, atau GIF)" },
        { status: 400 }
      );
    }

    if (file.type && file.type !== detected.mime) {
      return NextResponse.json(
        { error: "Tipe file tidak sesuai dengan isi gambar" },
        { status: 400 }
      );
    }

    const now = new Date();
    const ym = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
    const filename = `uploads/${ym}/${Date.now()}-${randomUUID().slice(0, 8)}${detected.ext}`;

    // Primary Cloud Storage: Cloudflare R2 (zero egress CDN)
    if (hasR2Config()) {
      const url = await uploadToR2({
        key: filename,
        body: buffer,
        contentType: detected.mime,
      });
      return NextResponse.json({ url, storage: "cloudflare-r2" });
    }

    // Fallback Cloud Storage: Vercel Blob when BLOB_READ_WRITE_TOKEN is present
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put(filename, buffer, {
        access: "public",
        contentType: detected.mime,
      });
      return NextResponse.json({ url: blob.url, storage: "vercel-blob" });
    }

    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        { error: "Penyimpanan media produksi belum dikonfigurasi." },
        { status: 503 }
      );
    }

    // Local development fallback: save under public/uploads/
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });
    const basename = path.basename(filename);
    const dest = path.join(uploadsDir, basename);
    await fs.writeFile(dest, buffer);

    return NextResponse.json({
      url: `/uploads/${basename}`,
      storage: "local",
    });
  } catch (error) {
    console.error("POST /api/admin/upload error:", error);
    return NextResponse.json(
      { error: "Gagal mengunggah gambar" },
      { status: 500 }
    );
  }
}
