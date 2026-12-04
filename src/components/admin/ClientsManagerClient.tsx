"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { ClientLogoStyle } from "@/db/schema";
import type { ManagedClient } from "@/lib/clients-repository";
import { ClientLogoImg } from "@/components/Icons";

const LOGO_STYLES: { value: ClientLogoStyle; label: string }[] = [
  { value: "pill", label: "Pill" },
  { value: "bubble", label: "Bubble (Dark)" },
  { value: "arc", label: "Lines (Top/Bottom)" },
  { value: "box", label: "Box" },
  { value: "dot", label: "Dot Accent" },
  { value: "underline", label: "Underline" },
];

export function ClientsManagerClient({
  initialClients,
}: {
  initialClients: ManagedClient[];
}) {
  const router = useRouter();
  const [items, setItems] = useState<ManagedClient[]>(initialClients);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [style, setStyle] = useState<ClientLogoStyle>("pill");
  const [logoUrl, setLogoUrl] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [industry, setIndustry] = useState("");
  const [active, setActive] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setStyle("pill");
    setLogoUrl("");
    setWebsiteUrl("");
    setIndustry("");
    setActive(true);
    setError(null);
  };

  const startEdit = (client: ManagedClient) => {
    setEditingId(client.id);
    setName(client.name);
    setStyle(client.style);
    setLogoUrl(client.logoUrl ?? "");
    setWebsiteUrl(client.websiteUrl ?? "");
    setIndustry(client.industry ?? "");
    setActive(client.active);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUploadLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload logo gagal.");
        return;
      }
      setLogoUrl(data.url);
    } catch {
      setError("Koneksi gagal saat upload logo.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name: name.trim(),
      style,
      logoUrl: logoUrl.trim() || null,
      websiteUrl: websiteUrl.trim() || null,
      industry: industry.trim(),
      active,
    };

    try {
      const endpoint = editingId
        ? `/api/admin/clients/${editingId}`
        : "/api/admin/clients";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Gagal menyimpan data klien.");
        return;
      }

      if (editingId) {
        setItems((prev) =>
          prev.map((c) => (c.id === editingId ? data.client : c))
        );
      } else {
        setItems((prev) => [...prev, data.client]);
      }

      resetForm();
      router.refresh();
    } catch {
      setError("Koneksi gagal saat menyimpan klien.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (client: ManagedClient) => {
    setBusyId(client.id);
    try {
      const res = await fetch(`/api/admin/clients/${client.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !client.active }),
      });
      if (res.ok) {
        const data = await res.json();
        setItems((prev) =>
          prev.map((c) => (c.id === client.id ? data.client : c))
        );
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleMove = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const current = items[index];
    const swap = items[target];
    setBusyId(current.id);
    try {
      await Promise.all([
        fetch(`/api/admin/clients/${current.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sortOrder: target }),
        }),
        fetch(`/api/admin/clients/${swap.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sortOrder: index }),
        }),
      ]);
      const next = [...items];
      next[index] = { ...swap, sortOrder: index };
      next[target] = { ...current, sortOrder: target };
      setItems(next);
      router.refresh();
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (client: ManagedClient) => {
    if (!window.confirm(`Hapus klien "${client.name}" secara permanen?`)) {
      return;
    }
    setBusyId(client.id);
    try {
      const res = await fetch(`/api/admin/clients/${client.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setItems((prev) => prev.filter((c) => c.id !== client.id));
        if (editingId === client.id) resetForm();
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-widest text-[#0f7a55] uppercase">
          MANAJEMEN PARTNER &amp; KLIEN
        </p>
        <h1 className="mt-1 font-headline text-4xl tracking-wide text-[#1d2b25]">
          DAFTAR KLIEN
        </h1>
        <p className="mt-1 text-sm text-[#1d2b25]/70">
          Tambah, edit, atur urutan, atau sembunyikan logo klien yang tampil di
          section <strong>OUR CLIENTS</strong> pada halaman utama.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Form Add / Edit */}
        <form
          onSubmit={handleSubmit}
          className="h-fit space-y-4 rounded-2xl border border-[#1d2b25]/10 bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-2xl tracking-wide text-[#1d2b25]">
              {editingId ? "EDIT KLIEN" : "TAMBAH KLIEN BARU"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#1d2b25]/60 hover:bg-[#f3f0ea]"
              >
                <X className="size-3.5" />
                Batal
              </button>
            )}
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {error}
            </div>
          )}

          {/* Live Preview Box */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea] px-4 py-6">
            <span className="mb-2 text-[10px] font-semibold tracking-widest text-[#1d2b25]/50 uppercase">
              Preview di Website
            </span>
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoUrl}
                alt={name || "Preview logo"}
                className="max-h-12 w-auto max-w-[180px] object-contain"
              />
            ) : (
              <ClientLogoImg
                name={(name.trim() || "BRAND NAME").toUpperCase()}
                style={style}
              />
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
              Nama Klien / Brand*
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: NORTHLINE atau PT Maju Jaya"
              className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
              Upload Logo Gambar (Opsional)
            </label>
            <div className="flex items-center gap-2">
              <label className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#0f7a55]/40 bg-[#0f7a55]/5 px-3 py-2 text-xs font-semibold text-[#0f7a55] hover:bg-[#0f7a55]/10">
                <Upload className="size-3.5" />
                {uploading ? "Mengunggah..." : "Upload PNG/WebP/JPG"}
                <input
                  type="file"
                  accept="image/png,image/webp,image/jpeg,image/avif,image/gif"
                  onChange={handleUploadLogo}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
              {logoUrl && (
                <button
                  type="button"
                  onClick={() => setLogoUrl("")}
                  className="rounded-xl border border-[#1d2b25]/15 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  Hapus
                </button>
              )}
            </div>
            <input
              type="text"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="Atau tempel URL logo gambar..."
              className="mt-2 w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-1.5 text-xs text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
            />
          </div>

          {!logoUrl && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                Gaya Badge Otomatis (Jika Tanpa Gambar)
              </label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value as ClientLogoStyle)}
                className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              >
                {LOGO_STYLES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                Industri / Bidang (Opsional)
              </label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="Mis. Fintech, F&B, Teknologi"
                className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                Website Klien (Opsional)
              </label>
              <input
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#1d2b25]">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="size-4 accent-[#0f7a55]"
            />
            Tampilkan di website utama
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f7a55] px-4 py-2.5 text-sm font-semibold text-[#f3f0ea] transition-colors hover:bg-[#0c6344] disabled:opacity-60"
          >
            {editingId ? <Save className="size-4" /> : <Plus className="size-4" />}
            {saving
              ? "Menyimpan..."
              : editingId
                ? "Simpan Perubahan"
                : "Tambah Klien"}
          </button>
        </form>

        {/* Clients List */}
        <div className="rounded-2xl border border-[#1d2b25]/10 bg-white p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-headline text-2xl tracking-wide text-[#1d2b25]">
              KLIEN TERDAFTAR ({items.length})
            </h2>
            <span className="text-xs text-[#1d2b25]/60">
              {items.filter((c) => c.active).length} aktif tampil di homepage
            </span>
          </div>

          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#1d2b25]/55">
              Belum ada klien. Tambahkan klien pertama di formulir sebelah kiri.
            </p>
          ) : (
            <div className="divide-y divide-[#1d2b25]/10">
              {items.map((client, idx) => (
                <div
                  key={client.id}
                  className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-6 text-center font-headline text-lg text-[#0f7a55] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="flex h-12 w-28 shrink-0 items-center justify-center rounded-xl border border-[#1d2b25]/10 bg-[#f3f0ea] px-2">
                      {client.logoUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={client.logoUrl}
                          alt={client.name}
                          className="max-h-9 w-auto max-w-[96px] object-contain"
                        />
                      ) : (
                        <div className="scale-75">
                          <ClientLogoImg
                            name={client.name.toUpperCase()}
                            style={client.style}
                          />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-[#1d2b25]">
                          {client.name}
                        </p>
                        {client.industry && (
                          <span className="rounded-full bg-[#f3f0ea] px-2 py-0.5 text-[11px] text-[#1d2b25]/70">
                            {client.industry}
                          </span>
                        )}
                      </div>
                      {client.websiteUrl && (
                        <a
                          href={client.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#0f7a55] hover:underline"
                        >
                          {client.websiteUrl.replace(/^https?:\/\//, "")}
                          <ExternalLink className="size-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      disabled={busyId === client.id}
                      onClick={() => handleToggleActive(client)}
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-opacity hover:opacity-80 disabled:opacity-40 ${
                        client.active
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {client.active ? "Aktif" : "Disembunyikan"}
                    </button>

                    <button
                      type="button"
                      disabled={idx === 0 || busyId === client.id}
                      onClick={() => handleMove(idx, -1)}
                      className="rounded-lg p-1.5 text-[#1d2b25]/60 hover:bg-[#f3f0ea] disabled:opacity-30"
                      title="Naikkan urutan"
                    >
                      <ArrowUp className="size-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === items.length - 1 || busyId === client.id}
                      onClick={() => handleMove(idx, 1)}
                      className="rounded-lg p-1.5 text-[#1d2b25]/60 hover:bg-[#f3f0ea] disabled:opacity-30"
                      title="Turunkan urutan"
                    >
                      <ArrowDown className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(client)}
                      className="rounded-lg p-1.5 text-[#1d2b25]/70 hover:bg-[#f3f0ea] hover:text-[#0f7a55]"
                      title="Edit klien"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      type="button"
                      disabled={busyId === client.id}
                      onClick={() => handleDelete(client)}
                      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-40"
                      title="Hapus klien"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
