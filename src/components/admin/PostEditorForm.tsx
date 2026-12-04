"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ImagePlus,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import type { ArticleBlock } from "@/lib/content";
import type { ManagedPost } from "@/lib/posts-repository";
import { slugify } from "@/lib/validation";

const DEFAULT_CATEGORIES = ["Developer", "IT", "Bisnis", "Marketing"];

const BLOCK_TYPES: { type: ArticleBlock["type"]; label: string }[] = [
  { type: "heading", label: "Heading" },
  { type: "paragraph", label: "Paragraf" },
  { type: "list", label: "Daftar (List)" },
  { type: "quote", label: "Kutipan (Quote)" },
  { type: "callout", label: "Callout" },
  { type: "stat", label: "Statistik" },
];

function createEmptyBlock(type: ArticleBlock["type"]): ArticleBlock {
  switch (type) {
    case "heading":
      return { type: "heading", text: "" };
    case "paragraph":
      return { type: "paragraph", text: "" };
    case "list":
      return { type: "list", items: [""] };
    case "quote":
      return { type: "quote", text: "" };
    case "callout":
      return { type: "callout", text: "" };
    case "stat":
      return { type: "stat", value: "", label: "" };
  }
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function BlockListEditor({
  blocks,
  onChange,
  langLabel,
}: {
  blocks: ArticleBlock[];
  onChange: (next: ArticleBlock[]) => void;
  langLabel: string;
}) {
  const updateBlock = (index: number, nextBlock: ArticleBlock) => {
    const copy = [...blocks];
    copy[index] = nextBlock;
    onChange(copy);
  };

  const removeBlock = (index: number) => {
    if (blocks.length <= 1) return;
    onChange(blocks.filter((_, i) => i !== index));
  };

  const moveBlock = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= blocks.length) return;
    const copy = [...blocks];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  const addBlock = (type: ArticleBlock["type"]) => {
    onChange([...blocks, createEmptyBlock(type)]);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold tracking-wider text-[#1d2b25]/70 uppercase">
          Blok Konten ({langLabel}) — mendukung **teks tebal**
        </p>
      </div>

      <div className="space-y-3">
        {blocks.map((block, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/35 p-3.5"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="rounded-md bg-[#1d2b25] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#f3f0ea] uppercase">
                {block.type} #{idx + 1}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveBlock(idx, -1)}
                  disabled={idx === 0}
                  className="rounded p-1 text-[#1d2b25]/60 hover:bg-white disabled:opacity-30"
                  title="Pindah ke atas"
                >
                  <ArrowUp className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveBlock(idx, 1)}
                  disabled={idx === blocks.length - 1}
                  className="rounded p-1 text-[#1d2b25]/60 hover:bg-white disabled:opacity-30"
                  title="Pindah ke bawah"
                >
                  <ArrowDown className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeBlock(idx)}
                  disabled={blocks.length <= 1}
                  className="rounded p-1 text-red-600 hover:bg-red-50 disabled:opacity-30"
                  title="Hapus blok"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>

            {block.type === "list" ? (
              <div className="space-y-2">
                {block.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const nextItems = [...block.items];
                        nextItems[itemIdx] = e.target.value;
                        updateBlock(idx, { type: "list", items: nextItems });
                      }}
                      placeholder={`Poin #${itemIdx + 1}`}
                      className="flex-1 rounded-lg border border-[#1d2b25]/15 bg-white px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={block.items.length <= 1}
                      onClick={() => {
                        updateBlock(idx, {
                          type: "list",
                          items: block.items.filter((_, i) => i !== itemIdx),
                        });
                      }}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-30"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateBlock(idx, {
                      type: "list",
                      items: [...block.items, ""],
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f7a55] hover:underline"
                >
                  <Plus className="size-3.5" />
                  Tambah poin daftar
                </button>
              </div>
            ) : block.type === "stat" ? (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <input
                  type="text"
                  value={block.value}
                  onChange={(e) =>
                    updateBlock(idx, {
                      type: "stat",
                      value: e.target.value,
                      label: block.label,
                    })
                  }
                  placeholder="Nilai (mis. 78%)"
                  className="rounded-lg border border-[#1d2b25]/15 bg-white px-3 py-2 text-sm font-semibold text-[#1d2b25] focus:border-[#0f7a55] focus:outline-none"
                />
                <input
                  type="text"
                  value={block.label}
                  onChange={(e) =>
                    updateBlock(idx, {
                      type: "stat",
                      value: block.value,
                      label: e.target.value,
                    })
                  }
                  placeholder="Keterangan statistik..."
                  className="rounded-lg border border-[#1d2b25]/15 bg-white px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:outline-none sm:col-span-2"
                />
              </div>
            ) : block.type === "heading" ? (
              <input
                type="text"
                value={block.text}
                onChange={(e) =>
                  updateBlock(idx, { type: "heading", text: e.target.value })
                }
                placeholder="Subjudul bagian..."
                className="w-full rounded-lg border border-[#1d2b25]/15 bg-white px-3 py-2 text-sm font-semibold text-[#1d2b25] focus:border-[#0f7a55] focus:outline-none"
              />
            ) : (
              <textarea
                rows={block.type === "paragraph" ? 4 : 2}
                value={block.text}
                onChange={(e) =>
                  updateBlock(idx, { type: block.type, text: e.target.value })
                }
                placeholder={
                  block.type === "quote"
                    ? "Tulis kutipan penting..."
                    : block.type === "callout"
                      ? "Tulis sorotan / catatan penting..."
                      : "Tulis paragraf..."
                }
                className="w-full resize-y rounded-lg border border-[#1d2b25]/15 bg-white px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:outline-none"
              />
            )}
          </div>
        ))}
      </div>

      {/* Add block toolbar */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <span className="text-xs font-medium text-[#1d2b25]/60">Tambah blok:</span>
        {BLOCK_TYPES.map((bt) => (
          <button
            key={bt.type}
            type="button"
            onClick={() => addBlock(bt.type)}
            className="inline-flex items-center gap-1 rounded-lg border border-[#1d2b25]/15 bg-white px-2.5 py-1.5 text-xs font-medium text-[#1d2b25] transition-colors hover:border-[#0f7a55] hover:text-[#0f7a55]"
          >
            <Plus className="size-3" />
            {bt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function PostEditorForm({ initialPost }: { initialPost?: ManagedPost }) {
  const router = useRouter();
  const isEdit = Boolean(initialPost);

  const [activeLang, setActiveLang] = useState<"id" | "en">("id");
  const [contentType, setContentType] = useState<"article" | "news">(
    initialPost?.contentType ?? "article"
  );
  const [status, setStatus] = useState<"draft" | "published">(
    initialPost?.status ?? "published"
  );
  const [featured, setFeatured] = useState<boolean>(
    initialPost?.featured ?? false
  );

  const [titleId, setTitleId] = useState(initialPost?.titleId ?? "");
  const [excerptId, setExcerptId] = useState(initialPost?.excerptId ?? "");
  const [bodyId, setBodyId] = useState<ArticleBlock[]>(
    initialPost?.bodyId?.length
      ? initialPost.bodyId
      : [{ type: "paragraph", text: "" }]
  );

  const [title, setTitle] = useState(initialPost?.title ?? "");
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt ?? "");
  const [body, setBody] = useState<ArticleBlock[]>(
    initialPost?.body?.length
      ? initialPost.body
      : [{ type: "paragraph", text: "" }]
  );

  const [slug, setSlug] = useState(initialPost?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [categories, setCategories] = useState<string[]>(
    initialPost?.categories?.length ? initialPost.categories : ["IT"]
  );
  const [customCategory, setCustomCategory] = useState("");
  const [date, setDate] = useState(initialPost?.date ?? todayIso());
  const [author, setAuthor] = useState(initialPost?.author ?? "Tim Agats");
  const [photo, setPhoto] = useState(initialPost?.photo ?? "");
  const [palette0, setPalette0] = useState(
    initialPost?.palette?.[0] ?? "#0f7a55"
  );
  const [palette1, setPalette1] = useState(
    initialPost?.palette?.[1] ?? "#1d2b25"
  );
  const [sourcesText, setSourcesText] = useState(
    (initialPost?.sources ?? []).join("\n")
  );

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTitleIdChange = (val: string) => {
    setTitleId(val);
    if (!slugTouched) {
      setSlug(slugify(val));
    }
  };

  const handleTitleEnChange = (val: string) => {
    setTitle(val);
    if (!slugTouched && !titleId) {
      setSlug(slugify(val));
    }
  };

  const toggleCategory = (cat: string) => {
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleAddCustomCategory = () => {
    const clean = customCategory.trim();
    if (!clean) return;
    if (!categories.includes(clean)) {
      setCategories((prev) => [...prev, clean]);
    }
    setCustomCategory("");
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload gambar gagal.");
        return;
      }
      setPhoto(data.url);
    } catch {
      setError("Gagal mengunggah gambar.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const cleanBlocks = (blocks: ArticleBlock[]): ArticleBlock[] =>
    blocks
      .map((b) => {
        if (b.type === "list") {
          const items = b.items.map((i) => i.trim()).filter(Boolean);
          return items.length > 0 ? { type: "list" as const, items } : null;
        }
        if (b.type === "stat") {
          return b.value.trim() && b.label.trim()
            ? {
                type: "stat" as const,
                value: b.value.trim(),
                label: b.label.trim(),
              }
            : null;
        }
        return b.text.trim() ? { type: b.type, text: b.text.trim() } : null;
      })
      .filter((b): b is ArticleBlock => b !== null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const cleanedId = cleanBlocks(bodyId);
    const cleanedEn = cleanBlocks(body);

    // Fallback so single-language authoring still works smoothly
    const finalTitleId = titleId.trim() || title.trim();
    const finalTitleEn = title.trim() || titleId.trim();
    const finalExcerptId = excerptId.trim() || excerpt.trim();
    const finalExcerptEn = excerpt.trim() || excerptId.trim();
    const finalBodyId = cleanedId.length > 0 ? cleanedId : cleanedEn;
    const finalBodyEn = cleanedEn.length > 0 ? cleanedEn : cleanedId;

    const payload = {
      slug: slug.trim() || slugify(finalTitleEn || finalTitleId),
      contentType,
      status,
      featured,
      title: finalTitleEn,
      excerpt: finalExcerptEn,
      body: finalBodyEn,
      titleId: finalTitleId,
      excerptId: finalExcerptId,
      bodyId: finalBodyId,
      type: contentType === "news" ? "News" : "Article",
      categories,
      date,
      author: author.trim() || "Tim Agats",
      palette: [palette0, palette1] as [string, string],
      photo: photo.trim() || null,
      sources: sourcesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      const endpoint = isEdit
        ? `/api/admin/posts/${initialPost!.id}`
        : "/api/admin/posts";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Gagal menyimpan konten.");
        return;
      }

      router.push("/admin/posts/");
      router.refresh();
    } catch {
      setError("Koneksi gagal saat menyimpan konten.");
    } finally {
      setSaving(false);
    }
  };

  const allCategoryChips = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...categories])
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            href="/admin/posts/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1d2b25]/65 hover:text-[#0f7a55]"
          >
            <ArrowLeft className="size-3.5" />
            Kembali ke Daftar Konten
          </Link>
          <h1 className="mt-1 font-headline text-4xl tracking-wide text-[#1d2b25]">
            {isEdit ? "EDIT KONTEN" : "BUAT BERITA / ARTIKEL"}
          </h1>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f7a55] px-5 py-2.5 text-sm font-semibold text-[#f3f0ea] transition-colors hover:bg-[#0c6344] disabled:opacity-60"
        >
          <Save className="size-4" />
          {saving ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Simpan Konten"}
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main content column */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-[#1d2b25]/10 bg-white p-6">
            {/* Language tabs */}
            <div className="mb-5 flex items-center justify-between border-b border-[#1d2b25]/10 pb-3">
              <div className="inline-flex rounded-xl bg-[#f3f0ea] p-1">
                <button
                  type="button"
                  onClick={() => setActiveLang("id")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    activeLang === "id"
                      ? "bg-[#0f7a55] text-[#f3f0ea]"
                      : "text-[#1d2b25]/70 hover:text-[#1d2b25]"
                  }`}
                >
                  Bahasa Indonesia (ID)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLang("en")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    activeLang === "en"
                      ? "bg-[#0f7a55] text-[#f3f0ea]"
                      : "text-[#1d2b25]/70 hover:text-[#1d2b25]"
                  }`}
                >
                  English (EN)
                </button>
              </div>
              <span className="text-[11px] text-[#1d2b25]/55">
                Isi salah satu atau keduanya
              </span>
            </div>

            {activeLang === "id" ? (
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                    Judul (Bahasa Indonesia)
                  </label>
                  <input
                    type="text"
                    value={titleId}
                    onChange={(e) => handleTitleIdChange(e.target.value)}
                    placeholder="Contoh: Agats Studio Meluncurkan Layanan Motion Design Baru"
                    className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3.5 py-2.5 text-sm font-medium text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                    Ringkasan / Excerpt (ID)
                  </label>
                  <textarea
                    rows={3}
                    value={excerptId}
                    onChange={(e) => setExcerptId(e.target.value)}
                    placeholder="Ringkasan singkat 1–2 kalimat yang muncul di kartu berita/artikel..."
                    className="w-full resize-y rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3.5 py-2.5 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                  />
                </div>

                <BlockListEditor
                  blocks={bodyId}
                  onChange={setBodyId}
                  langLabel="ID"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                    Title (English)
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => handleTitleEnChange(e.target.value)}
                    placeholder="e.g. Agats Studio Launches New Motion Design Practice"
                    className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3.5 py-2.5 text-sm font-medium text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                    Excerpt (EN)
                  </label>
                  <textarea
                    rows={3}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Short 1–2 sentence summary shown on blog cards..."
                    className="w-full resize-y rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3.5 py-2.5 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                  />
                </div>

                <BlockListEditor
                  blocks={body}
                  onChange={setBody}
                  langLabel="EN"
                />
              </div>
            )}
          </div>

          {/* Sources */}
          <div className="rounded-2xl border border-[#1d2b25]/10 bg-white p-6">
            <label className="mb-1.5 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
              Sumber / Referensi (1 baris per sumber, opsional)
            </label>
            <textarea
              rows={3}
              value={sourcesText}
              onChange={(e) => setSourcesText(e.target.value)}
              placeholder={"McKinsey Global Survey (2026)\nAgats Internal Research"}
              className="w-full resize-y rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3.5 py-2.5 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Right sidebar metadata */}
        <div className="space-y-6">
          {/* Publish settings */}
          <div className="space-y-4 rounded-2xl border border-[#1d2b25]/10 bg-white p-5">
            <h2 className="font-headline text-xl tracking-wide text-[#1d2b25]">
              PUBLIKASI
            </h2>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1d2b25]/70 uppercase">
                Tipe Konten
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { value: "article", label: "Artikel" },
                    { value: "news", label: "Berita" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setContentType(opt.value)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                      contentType === opt.value
                        ? "border-[#0f7a55] bg-[#0f7a55] text-[#f3f0ea]"
                        : "border-[#1d2b25]/15 bg-white text-[#1d2b25]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1d2b25]/70 uppercase">
                Status
              </label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "draft" | "published")
                }
                className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              >
                <option value="published">Published (Tampil di Website)</option>
                <option value="draft">Draft (Disimpan Saja)</option>
              </select>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#1d2b25]">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="size-4 accent-[#0f7a55]"
              />
              Jadikan konten utama (Featured Hero)
            </label>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#1d2b25]/70 uppercase">
                Slug URL
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(slugify(e.target.value));
                }}
                placeholder="judul-artikel-anda"
                className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 font-mono text-xs text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1d2b25]/70 uppercase">
                  Tanggal
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-2.5 py-2 text-xs text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#1d2b25]/70 uppercase">
                  Penulis
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-2.5 py-2 text-xs text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Cover Image Upload */}
          <div className="space-y-3 rounded-2xl border border-[#1d2b25]/10 bg-white p-5">
            <h2 className="font-headline text-xl tracking-wide text-[#1d2b25]">
              GAMBAR COVER
            </h2>

            {photo ? (
              <div className="relative overflow-hidden rounded-xl border border-[#1d2b25]/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt="Cover preview"
                  className="h-40 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPhoto("")}
                  className="absolute top-2 right-2 rounded-lg bg-black/70 px-2 py-1 text-[11px] font-medium text-white hover:bg-black"
                >
                  Hapus
                </button>
              </div>
            ) : (
              <div className="flex h-32 flex-col items-center justify-center rounded-xl border border-dashed border-[#1d2b25]/25 bg-[#f3f0ea]/40 text-center text-xs text-[#1d2b25]/60">
                <ImagePlus className="mb-1.5 size-6 text-[#0f7a55]" />
                Belum ada gambar cover
              </div>
            )}

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#0f7a55]/40 bg-[#0f7a55]/5 px-3 py-2 text-xs font-semibold text-[#0f7a55] transition-colors hover:bg-[#0f7a55]/10">
              <Upload className="size-3.5" />
              {uploading ? "Mengunggah..." : "Upload Gambar (Max 5MB)"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                onChange={handleImageUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>

            <input
              type="text"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              placeholder="Atau tempel URL gambar..."
              className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-xs text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Categories & Palette */}
          <div className="space-y-4 rounded-2xl border border-[#1d2b25]/10 bg-white p-5">
            <h2 className="font-headline text-xl tracking-wide text-[#1d2b25]">
              KATEGORI &amp; WARNA
            </h2>

            <div className="flex flex-wrap gap-2">
              {allCategoryChips.map((cat) => {
                const selected = categories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      selected
                        ? "bg-[#0f7a55] text-[#f3f0ea]"
                        : "bg-[#f3f0ea] text-[#1d2b25]/70 hover:text-[#1d2b25]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="Tambah kategori baru..."
                className="flex-1 rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-1.5 text-xs text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddCustomCategory}
                className="rounded-xl bg-[#1d2b25] px-3 py-1.5 text-xs font-semibold text-[#f3f0ea]"
              >
                Tambah
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#1d2b25]/70">
                  Warna Utama
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={palette0}
                    onChange={(e) => setPalette0(e.target.value)}
                    className="h-8 w-10 cursor-pointer rounded border border-[#1d2b25]/15"
                  />
                  <span className="font-mono text-xs text-[#1d2b25]/70">
                    {palette0}
                  </span>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#1d2b25]/70">
                  Warna Sekunder
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={palette1}
                    onChange={(e) => setPalette1(e.target.value)}
                    className="h-8 w-10 cursor-pointer rounded border border-[#1d2b25]/15"
                  />
                  <span className="font-mono text-xs text-[#1d2b25]/70">
                    {palette1}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
