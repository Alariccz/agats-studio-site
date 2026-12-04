import React from "react";
import Link from "next/link";
import {
  Building2,
  Database,
  FilePlus2,
  FileText,
  Mail,
  Newspaper,
  Pencil,
} from "lucide-react";
import { hasDatabase } from "@/db";
import { listPosts } from "@/lib/posts-repository";
import { listInquiries } from "@/lib/inquiries-repository";
import { listClients } from "@/lib/clients-repository";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [allPosts, allInquiries, allClients] = await Promise.all([
    listPosts(),
    listInquiries(),
    listClients(false),
  ]);

  const articleCount = allPosts.filter((p) => p.contentType === "article").length;
  const newsCount = allPosts.filter((p) => p.contentType === "news").length;
  const publishedCount = allPosts.filter((p) => p.status === "published").length;
  const draftCount = allPosts.filter((p) => p.status === "draft").length;
  const newInquiryCount = allInquiries.filter((i) => i.status === "new").length;
  const activeClientsCount = allClients.filter((c) => c.active).length;

  const usingPostgres = hasDatabase();

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-widest text-[#0f7a55] uppercase">
            RINGKASAN STUDIO
          </p>
          <h1 className="mt-1 font-headline text-4xl tracking-wide text-[#1d2b25]">
            DASHBOARD ADMIN
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
              usingPostgres
                ? "bg-emerald-100 text-emerald-900"
                : "bg-amber-100 text-amber-900"
            }`}
          >
            <Database className="size-3.5" />
            {usingPostgres ? "PostgreSQL Connected" : "Local JSON Mode (.local-data)"}
          </span>

          <Link
            href="/admin/posts/new/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0f7a55] px-4 py-2.5 text-sm font-semibold text-[#f3f0ea] transition-colors hover:bg-[#0c6344]"
          >
            <FilePlus2 className="size-4" />
            Buat Berita / Artikel
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#1d2b25]/10 bg-white p-5">
          <div className="flex items-center justify-between text-[#1d2b25]/60">
            <span className="text-xs font-semibold uppercase">Total Artikel</span>
            <FileText className="size-4 text-[#0f7a55]" />
          </div>
          <p className="mt-3 font-headline text-4xl text-[#1d2b25]">
            {articleCount}
          </p>
          <p className="mt-1 text-xs text-[#1d2b25]/60">
            {publishedCount} published • {draftCount} draft
          </p>
        </div>

        <div className="rounded-2xl border border-[#1d2b25]/10 bg-white p-5">
          <div className="flex items-center justify-between text-[#1d2b25]/60">
            <span className="text-xs font-semibold uppercase">Total Berita</span>
            <Newspaper className="size-4 text-[#0f7a55]" />
          </div>
          <p className="mt-3 font-headline text-4xl text-[#1d2b25]">
            {newsCount}
          </p>
          <p className="mt-1 text-xs text-[#1d2b25]/60">
            Update &amp; rilis studio
          </p>
        </div>

        <div className="rounded-2xl border border-[#1d2b25]/10 bg-white p-5">
          <div className="flex items-center justify-between text-[#1d2b25]/60">
            <span className="text-xs font-semibold uppercase">Pesan Baru</span>
            <Mail className="size-4 text-[#0f7a55]" />
          </div>
          <p className="mt-3 font-headline text-4xl text-[#1d2b25]">
            {newInquiryCount}
          </p>
          <p className="mt-1 text-xs text-[#1d2b25]/60">
            Dari {allInquiries.length} total pesan contact
          </p>
        </div>

        <Link
          href="/admin/clients/"
          className="block rounded-2xl border border-[#1d2b25]/10 bg-white p-5 transition-colors hover:border-[#0f7a55]/40"
        >
          <div className="flex items-center justify-between text-[#1d2b25]/60">
            <span className="text-xs font-semibold uppercase">Total Klien</span>
            <Building2 className="size-4 text-[#0f7a55]" />
          </div>
          <p className="mt-3 font-headline text-4xl text-[#1d2b25]">
            {allClients.length}
          </p>
          <p className="mt-1 text-xs text-[#1d2b25]/60">
            {activeClientsCount} aktif tampil di homepage
          </p>
        </Link>
      </div>

      {/* Recent posts & inquiries */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#1d2b25]/10 bg-white p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-headline text-2xl tracking-wide text-[#1d2b25]">
              KONTEN TERBARU
            </h2>
            <Link
              href="/admin/posts/"
              className="text-xs font-semibold text-[#0f7a55] hover:underline"
            >
              Kelola Semua →
            </Link>
          </div>

          <div className="divide-y divide-[#1d2b25]/10">
            {allPosts.slice(0, 6).map((post) => (
              <div
                key={post.id}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase ${
                        post.contentType === "news"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {post.contentType === "news" ? "Berita" : "Artikel"}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        post.status === "published"
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {post.status === "published" ? "Published" : "Draft"}
                    </span>
                    <span className="text-xs text-[#1d2b25]/50">{post.date}</span>
                  </div>
                  <p className="mt-1 truncate text-sm font-semibold text-[#1d2b25]">
                    {post.titleId || post.title}
                  </p>
                </div>

                <Link
                  href={`/admin/posts/${post.id}/`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#1d2b25]/15 px-3 py-1.5 text-xs font-medium text-[#1d2b25] hover:border-[#0f7a55] hover:text-[#0f7a55]"
                >
                  <Pencil className="size-3" />
                  Edit
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#1d2b25]/10 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-headline text-2xl tracking-wide text-[#1d2b25]">
              PESAN MASUK
            </h2>
            <Link
              href="/admin/inquiries/"
              className="text-xs font-semibold text-[#0f7a55] hover:underline"
            >
              Lihat Semua →
            </Link>
          </div>

          {allInquiries.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#1d2b25]/55">
              Belum ada pesan dari halaman Contact.
            </p>
          ) : (
            <div className="divide-y divide-[#1d2b25]/10">
              {allInquiries.slice(0, 5).map((item) => (
                <div key={item.id} className="py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-[#1d2b25]">
                      {item.name}
                    </p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        item.status === "new"
                          ? "bg-[#ff9ec4]/40 text-[#1d2b25]"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="truncate text-xs text-[#1d2b25]/60">
                    {item.email}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[#1d2b25]/80">
                    {item.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
