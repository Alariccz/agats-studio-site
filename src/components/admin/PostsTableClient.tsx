"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ExternalLink,
  FilePlus2,
  Pencil,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import type { ManagedPost } from "@/lib/posts-repository";

export function PostsTableClient({
  initialPosts,
}: {
  initialPosts: ManagedPost[];
}) {
  const router = useRouter();
  const [posts, setPosts] = useState(initialPosts);
  const [typeFilter, setTypeFilter] = useState<"all" | "article" | "news">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      if (typeFilter !== "all" && post.contentType !== typeFilter) return false;
      if (statusFilter !== "all" && post.status !== statusFilter) return false;
      if (q) {
        const hay = `${post.title} ${post.titleId} ${post.slug} ${post.author}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, typeFilter, statusFilter, search]);

  const handleToggleStatus = async (post: ManagedPost) => {
    setBusyId(post.id);
    const nextStatus = post.status === "published" ? "draft" : "published";
    try {
      const res = await fetch(`/api/admin/posts/${post.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setPosts((prev) =>
          prev.map((p) => (p.id === post.id ? { ...p, status: nextStatus } : p))
        );
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (post: ManagedPost) => {
    if (!window.confirm(`Hapus "${post.titleId || post.title}" secara permanen?`)) {
      return;
    }
    setBusyId(post.id);
    try {
      const res = await fetch(`/api/admin/posts/${post.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p.id !== post.id));
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-widest text-[#0f7a55] uppercase">
            MANAJEMEN KONTEN
          </p>
          <h1 className="mt-1 font-headline text-4xl tracking-wide text-[#1d2b25]">
            BERITA &amp; ARTIKEL
          </h1>
        </div>
        <Link
          href="/admin/posts/new/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f7a55] px-4 py-2.5 text-sm font-semibold text-[#f3f0ea] transition-colors hover:bg-[#0c6344]"
        >
          <FilePlus2 className="size-4" />
          Buat Konten Baru
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#1d2b25]/10 bg-white p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "article", "news"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                typeFilter === t
                  ? "bg-[#1d2b25] text-[#f3f0ea]"
                  : "bg-[#f3f0ea] text-[#1d2b25]/70 hover:text-[#1d2b25]"
              }`}
            >
              {t === "all" ? "Semua Tipe" : t === "article" ? "Artikel" : "Berita"}
            </button>
          ))}

          <span className="mx-1 hidden h-4 w-px bg-[#1d2b25]/15 md:inline-block" />

          {(["all", "published", "draft"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === s
                  ? "bg-[#0f7a55] text-[#f3f0ea]"
                  : "bg-[#f3f0ea] text-[#1d2b25]/70 hover:text-[#1d2b25]"
              }`}
            >
              {s === "all" ? "Semua Status" : s === "published" ? "Published" : "Draft"}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#1d2b25]/45" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul atau slug..."
            className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/50 py-2 pr-3 pl-9 text-xs text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#1d2b25]/10 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#1d2b25]/10 bg-[#f3f0ea]/60 text-xs font-semibold text-[#1d2b25]/70 uppercase">
              <tr>
                <th className="px-4 py-3">Judul</th>
                <th className="px-4 py-3">Tipe</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1d2b25]/10">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-sm text-[#1d2b25]/55"
                  >
                    Tidak ada konten yang cocok dengan filter.
                  </td>
                </tr>
              ) : (
                filtered.map((post) => (
                  <tr key={post.id} className="hover:bg-[#f3f0ea]/30">
                    <td className="px-4 py-3.5">
                      <div className="flex items-start gap-2">
                        {post.featured && (
                          <Star className="mt-0.5 size-4 shrink-0 fill-amber-400 text-amber-500" />
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-[#1d2b25]">
                            {post.titleId || post.title}
                          </p>
                          <p className="text-xs text-[#1d2b25]/55">
                            /blog/{post.slug} • {post.categories.join(", ")}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          post.contentType === "news"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {post.contentType === "news" ? "Berita" : "Artikel"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        disabled={busyId === post.id}
                        onClick={() => handleToggleStatus(post)}
                        title="Klik untuk ubah status Published / Draft"
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition-opacity hover:opacity-80 disabled:opacity-40 ${
                          post.status === "published"
                            ? "bg-green-100 text-green-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {post.status === "published" ? "Published" : "Draft"}
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#1d2b25]/70">
                      {post.date}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        {post.status === "published" && (
                          <Link
                            href={`/blog/${post.slug}/`}
                            target="_blank"
                            className="rounded-lg p-1.5 text-[#1d2b25]/60 hover:bg-[#f3f0ea] hover:text-[#0f7a55]"
                            title="Lihat di website"
                          >
                            <ExternalLink className="size-4" />
                          </Link>
                        )}
                        <Link
                          href={`/admin/posts/${post.id}/`}
                          className="rounded-lg p-1.5 text-[#1d2b25]/70 hover:bg-[#f3f0ea] hover:text-[#0f7a55]"
                          title="Edit konten"
                        >
                          <Pencil className="size-4" />
                        </Link>
                        <button
                          type="button"
                          disabled={busyId === post.id}
                          onClick={() => handleDelete(post)}
                          className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-40"
                          title="Hapus konten"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
