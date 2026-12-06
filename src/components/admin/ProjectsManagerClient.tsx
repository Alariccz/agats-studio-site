"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  ImagePlus,
  Pencil,
  Plus,
  Save,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { ProjectCategory, ProjectMetric } from "@/db/schema";
import type { ManagedProject } from "@/lib/projects-repository";
import { unsplashUrl } from "@/components/Icons";

const CATEGORIES: ProjectCategory[] = [
  "Digital Presence",
  "Performance & Growth",
  "Creative Solutions",
];

const SUGGESTED_TAGS = [
  "Social Media",
  "Influencer Marketing",
  "Creative Concepts",
  "Digital Advertising",
  "Creative Campaigns",
  "Copywriting",
  "Graphic Design",
  "E-Commerce",
  "Content Creation",
  "PR",
  "OOH",
  "Web & Motion",
];

export function ProjectsManagerClient({
  initialProjects,
}: {
  initialProjects: ManagedProject[];
}) {
  const router = useRouter();
  const [items, setItems] = useState<ManagedProject[]>(initialProjects);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("Digital Presence");
  const [accentLabel, setAccentLabel] = useState("CASE STUDY");
  const [summary, setSummary] = useState("");
  const [photo, setPhoto] = useState("");
  const [tags, setTags] = useState<string[]>(["Social Media", "Graphic Design"]);
  const [customTag, setCustomTag] = useState("");
  const [metrics, setMetrics] = useState<ProjectMetric[]>([
    { value: "2.4M+", label: "Campaign Reach" },
    { value: "+64%", label: "Engagement Lift" },
  ]);
  const [featured, setFeatured] = useState(false);
  const [active, setActive] = useState(true);
  const [liveUrl, setLiveUrl] = useState("");
  const [year, setYear] = useState("2026");
  const [challenge, setChallenge] = useState("");
  const [solution, setSolution] = useState("");
  const [outcome, setOutcome] = useState("");
  const [gallery, setGallery] = useState<string[]>([]);
  const [galleryUrlInput, setGalleryUrlInput] = useState("");
  const [uploadingGallery, setUploadingGallery] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setCategory("Digital Presence");
    setAccentLabel("CASE STUDY");
    setSummary("");
    setPhoto("");
    setTags(["Social Media", "Graphic Design"]);
    setCustomTag("");
    setMetrics([
      { value: "", label: "" },
      { value: "", label: "" },
    ]);
    setFeatured(false);
    setActive(true);
    setLiveUrl("");
    setYear("2026");
    setChallenge("");
    setSolution("");
    setOutcome("");
    setGallery([]);
    setGalleryUrlInput("");
    setError(null);
  };

  const startEdit = (proj: ManagedProject) => {
    setEditingId(proj.id);
    setName(proj.name);
    setCategory(proj.category);
    setAccentLabel(proj.accentLabel);
    setSummary(proj.summary);
    setPhoto(proj.photo ?? "");
    setTags(proj.tags);
    setMetrics(
      proj.metrics.length > 0 ? proj.metrics : [{ value: "", label: "" }]
    );
    setFeatured(proj.featured);
    setActive(proj.active);
    setLiveUrl(proj.liveUrl ?? "");
    setYear(proj.year ?? "");
    setChallenge(proj.challenge ?? "");
    setSolution(proj.solution ?? "");
    setOutcome(proj.outcome ?? "");
    setGallery(proj.gallery ?? []);
    setGalleryUrlInput("");
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleTag = (tag: string) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const addCustomTag = () => {
    const clean = customTag.trim();
    if (!clean) return;
    if (!tags.includes(clean)) setTags((prev) => [...prev, clean]);
    setCustomTag("");
  };

  const updateMetric = (idx: number, field: "value" | "label", val: string) => {
    setMetrics((prev) =>
      prev.map((m, i) => (i === idx ? { ...m, [field]: val } : m))
    );
  };

  const handleUploadPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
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
        setError(data.error || "Upload gambar gagal.");
        return;
      }
      setPhoto(data.url);
    } catch {
      setError("Koneksi gagal saat upload gambar.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleUploadGalleryImage = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingGallery(true);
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
        setError(data.error || "Upload gambar galeri gagal.");
        return;
      }
      setGallery((prev) => [...prev, data.url]);
    } catch {
      setError("Koneksi gagal saat upload gambar galeri.");
    } finally {
      setUploadingGallery(false);
      e.target.value = "";
    }
  };

  const handleAddGalleryUrl = () => {
    const clean = galleryUrlInput.trim();
    if (!clean) return;
    setGallery((prev) => [...prev, clean]);
    setGalleryUrlInput("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const cleanedMetrics = metrics
      .map((m) => ({ value: m.value.trim(), label: m.label.trim() }))
      .filter((m) => m.value && m.label);

    const payload = {
      name: name.trim(),
      category,
      accentLabel: accentLabel.trim() || "CASE STUDY",
      summary: summary.trim(),
      photo: photo.trim() || null,
      tags,
      metrics: cleanedMetrics,
      liveUrl: liveUrl.trim() || null,
      year: year.trim(),
      challenge: challenge.trim(),
      solution: solution.trim(),
      outcome: outcome.trim(),
      gallery,
      featured,
      active,
    };

    try {
      const endpoint = editingId
        ? `/api/admin/projects/${editingId}`
        : "/api/admin/projects";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Gagal menyimpan proyek.");
        return;
      }

      if (editingId) {
        setItems((prev) =>
          prev.map((p) => {
            if (p.id === editingId) return data.project;
            if (featured) return { ...p, featured: false };
            return p;
          })
        );
      } else {
        setItems((prev) => [
          ...(featured ? prev.map((p) => ({ ...p, featured: false })) : prev),
          data.project,
        ]);
      }

      resetForm();
      router.refresh();
    } catch {
      setError("Koneksi gagal saat menyimpan proyek.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (proj: ManagedProject) => {
    setBusyId(proj.id);
    try {
      const res = await fetch(`/api/admin/projects/${proj.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !proj.active }),
      });
      if (res.ok) {
        const data = await res.json();
        setItems((prev) =>
          prev.map((p) => (p.id === proj.id ? data.project : p))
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
        fetch(`/api/admin/projects/${current.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sortOrder: target }),
        }),
        fetch(`/api/admin/projects/${swap.id}`, {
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

  const handleDelete = async (proj: ManagedProject) => {
    if (!window.confirm(`Hapus proyek "${proj.name}" secara permanen?`)) return;
    setBusyId(proj.id);
    try {
      const res = await fetch(`/api/admin/projects/${proj.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setItems((prev) => prev.filter((p) => p.id !== proj.id));
        if (editingId === proj.id) resetForm();
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  const allTagChips = Array.from(new Set([...SUGGESTED_TAGS, ...tags]));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-widest text-[#0f7a55] uppercase">
          FEATURED WORK &amp; CASE STUDIES
        </p>
        <h1 className="mt-1 font-headline text-4xl tracking-wide text-[#1d2b25]">
          PORTFOLIO / WORK
        </h1>
        <p className="mt-1 text-sm text-[#1d2b25]/70">
          Kelola studi kasus proyek yang tampil di section{" "}
          <strong>Featured Work</strong> (homepage) dan halaman{" "}
          <strong>/work/</strong> — lengkap dengan metrik pencapaian, tag
          layanan, dan gambar visual.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form Add / Edit */}
        <form
          onSubmit={handleSubmit}
          className="h-fit space-y-4 rounded-2xl border border-[#1d2b25]/10 bg-white p-5 lg:col-span-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-2xl tracking-wide text-[#1d2b25]">
              {editingId ? "EDIT PROYEK" : "TAMBAH PROYEK BARU"}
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

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
              Nama Klien / Proyek*
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: CLIENT ONE atau REBRANDING KOPI NUSANTARA"
              className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                Kategori*
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                Label Gambar (Accent)
              </label>
              <input
                type="text"
                value={accentLabel}
                onChange={(e) => setAccentLabel(e.target.value)}
                placeholder="BRAND LAUNCH 01"
                className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
              Deskripsi / Summary*
            </label>
            <textarea
              rows={3}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Ceritakan singkat tantangan klien, pendekatan kreatif, dan hasil kampanyenya..."
              className="w-full resize-y rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Metrics */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#1d2b25]/75 uppercase">
                Metrik Pencapaian (Contoh: 2.4M+ / Campaign Reach)
              </label>
              <button
                type="button"
                onClick={() =>
                  setMetrics((prev) => [...prev, { value: "", label: "" }])
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f7a55] hover:underline"
              >
                <Plus className="size-3.5" />
                Tambah
              </button>
            </div>
            {metrics.map((m, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={m.value}
                  onChange={(e) => updateMetric(idx, "value", e.target.value)}
                  placeholder="2.4M+"
                  className="w-28 rounded-lg border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-2.5 py-1.5 text-sm font-semibold text-[#0f7a55] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  value={m.label}
                  onChange={(e) => updateMetric(idx, "label", e.target.value)}
                  placeholder="Campaign Reach"
                  className="flex-1 rounded-lg border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-2.5 py-1.5 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  disabled={metrics.length <= 1}
                  onClick={() =>
                    setMetrics((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-30"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Photo upload */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#1d2b25]/75 uppercase">
              Gambar Proyek (Cover)
            </label>
            {photo ? (
              <div className="relative overflow-hidden rounded-xl border border-[#1d2b25]/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={unsplashUrl(photo, 800)}
                  alt="Project cover preview"
                  className="h-36 w-full object-cover"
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
              <div className="flex h-24 flex-col items-center justify-center rounded-xl border border-dashed border-[#1d2b25]/25 bg-[#f3f0ea]/40 text-xs text-[#1d2b25]/55">
                <ImagePlus className="mb-1 size-5 text-[#0f7a55]" />
                Belum ada gambar cover
              </div>
            )}

            <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#0f7a55]/40 bg-[#0f7a55]/5 px-3 py-2 text-xs font-semibold text-[#0f7a55] hover:bg-[#0f7a55]/10">
              <Upload className="size-3.5" />
              {uploading ? "Mengunggah..." : "Upload Gambar (Max 5MB)"}
              <input
                type="file"
                accept="image/png,image/webp,image/jpeg,image/avif,image/gif"
                onChange={handleUploadPhoto}
                disabled={uploading}
                className="hidden"
              />
            </label>
            <input
              type="text"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              placeholder="Atau tempel URL gambar..."
              className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-1.5 text-xs text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#1d2b25]/75 uppercase">
              Tag Layanan
            </label>
            <div className="flex flex-wrap gap-1.5">
              {allTagChips.map((tag) => {
                const selected = tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      selected
                        ? "bg-[#0f7a55] text-[#f3f0ea]"
                        : "bg-[#f3f0ea] text-[#1d2b25]/70 hover:text-[#1d2b25]"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={customTag}
                onChange={(e) => setCustomTag(e.target.value)}
                placeholder="Tambah tag custom..."
                className="flex-1 rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-1.5 text-xs text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={addCustomTag}
                className="rounded-xl bg-[#1d2b25] px-3 py-1.5 text-xs font-semibold text-[#f3f0ea]"
              >
                Tambah
              </button>
            </div>
          </div>

          {/* Live Website URL & Year */}
          <div className="space-y-3 border-t border-[#1d2b25]/10 pt-4">
            <p className="text-xs font-bold tracking-wider text-[#0f7a55] uppercase">
              Link Website Asli &amp; Studi Kasus Nyata
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                  URL Website Asli (Opsional)
                </label>
                <input
                  type="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://website-klien.com"
                  className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                  Tahun
                </label>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="2026"
                  className="w-full rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                01. The Challenge (Tantangan Klien)
              </label>
              <textarea
                rows={3}
                value={challenge}
                onChange={(e) => setChallenge(e.target.value)}
                placeholder="Apa masalah atau kebutuhan utama klien sebelum bekerja sama dengan Agats?"
                className="w-full resize-y rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                02. Our Approach &amp; Solution (Solusi yang Dibangun)
              </label>
              <textarea
                rows={3}
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                placeholder="Strategi, desain, arsitektur, atau fitur nyata yang kita bangun untuk menjawab tantangan tersebut..."
                className="w-full resize-y rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                03. The Outcome (Hasil &amp; Dampak Nyata)
              </label>
              <textarea
                rows={3}
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                placeholder="Dampak bisnis, peningkatan performa, atau testimoni hasil setelah proyek meluncur..."
                className="w-full resize-y rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-2 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Case Study Gallery */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#1d2b25]/75 uppercase">
                Galeri Screenshot / Visual Tambahan (Opsional)
              </label>
              {gallery.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {gallery.map((imgUrl, gi) => (
                    <div
                      key={`${imgUrl}-${gi}`}
                      className="relative overflow-hidden rounded-xl border border-[#1d2b25]/15"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={unsplashUrl(imgUrl, 400)}
                        alt={`Gallery ${gi + 1}`}
                        className="h-20 w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setGallery((prev) => prev.filter((_, i) => i !== gi))
                        }
                        className="absolute top-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] text-white hover:bg-black"
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#0f7a55]/40 bg-[#0f7a55]/5 px-3 py-2 text-xs font-semibold text-[#0f7a55] hover:bg-[#0f7a55]/10">
                <Upload className="size-3.5" />
                {uploadingGallery
                  ? "Mengunggah..."
                  : "Upload Screenshot Galeri"}
                <input
                  type="file"
                  accept="image/png,image/webp,image/jpeg,image/avif,image/gif"
                  onChange={handleUploadGalleryImage}
                  disabled={uploadingGallery}
                  className="hidden"
                />
              </label>

              <div className="flex gap-2">
                <input
                  type="url"
                  value={galleryUrlInput}
                  onChange={(e) => setGalleryUrlInput(e.target.value)}
                  placeholder="Atau tempel URL screenshot..."
                  className="flex-1 rounded-xl border border-[#1d2b25]/15 bg-[#f3f0ea]/30 px-3 py-1.5 text-xs text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddGalleryUrl}
                  className="rounded-xl bg-[#1d2b25] px-3 py-1.5 text-xs font-semibold text-[#f3f0ea]"
                >
                  Tambah
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#1d2b25]">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="size-4 accent-[#0f7a55]"
              />
              Jadikan Featured Case utama di halaman /work/
            </label>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#1d2b25]">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="size-4 accent-[#0f7a55]"
              />
              Tampilkan di website publik
            </label>
          </div>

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
                : "Tambah Proyek"}
          </button>
        </form>

        {/* Projects list */}
        <div className="rounded-2xl border border-[#1d2b25]/10 bg-white p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-headline text-2xl tracking-wide text-[#1d2b25]">
              PROYEK TERDAFTAR ({items.length})
            </h2>
            <span className="text-xs text-[#1d2b25]/60">
              {items.filter((p) => p.active).length} tampil di website
            </span>
          </div>

          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#1d2b25]/55">
              Belum ada proyek. Tambahkan proyek pertama di formulir sebelah kiri.
            </p>
          ) : (
            <div className="divide-y divide-[#1d2b25]/10">
              {items.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-1 w-6 shrink-0 text-center font-headline text-lg text-[#0f7a55] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-[#1d2b25]/10 bg-[#f3f0ea]">
                      {proj.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={unsplashUrl(proj.photo, 400)}
                          alt={proj.name}
                          className="size-full object-cover"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center text-[10px] font-semibold text-[#1d2b25]/45">
                          NO IMG
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        {proj.featured && (
                          <Star className="size-3.5 fill-amber-400 text-amber-500" />
                        )}
                        <p className="font-bold text-[#1d2b25]">{proj.name}</p>
                        <span className="rounded-full bg-[#f3f0ea] px-2 py-0.5 text-[11px] font-medium text-[#1d2b25]/75">
                          {proj.category}
                        </span>
                      </div>

                      <p className="mt-1 line-clamp-2 text-xs text-[#1d2b25]/70">
                        {proj.summary}
                      </p>

                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#0f7a55] hover:underline"
                        >
                          {proj.liveUrl.replace(/^https?:\/\//, "")}
                          <ExternalLink className="size-3" />
                        </a>
                      )}

                      {proj.metrics.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {proj.metrics.map((m, mi) => (
                            <span
                              key={mi}
                              className="rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-[#0f7a55]"
                            >
                              {m.value}{" "}
                              <span className="font-normal text-[#1d2b25]/65">
                                {m.label}
                              </span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-end gap-1">
                    <button
                      type="button"
                      disabled={busyId === proj.id}
                      onClick={() => handleToggleActive(proj)}
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-opacity hover:opacity-80 disabled:opacity-40 ${
                        proj.active
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {proj.active ? "Aktif" : "Draft"}
                    </button>
                    <button
                      type="button"
                      disabled={idx === 0 || busyId === proj.id}
                      onClick={() => handleMove(idx, -1)}
                      className="rounded-lg p-1.5 text-[#1d2b25]/60 hover:bg-[#f3f0ea] disabled:opacity-30"
                      title="Naikkan urutan"
                    >
                      <ArrowUp className="size-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === items.length - 1 || busyId === proj.id}
                      onClick={() => handleMove(idx, 1)}
                      className="rounded-lg p-1.5 text-[#1d2b25]/60 hover:bg-[#f3f0ea] disabled:opacity-30"
                      title="Turunkan urutan"
                    >
                      <ArrowDown className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(proj)}
                      className="rounded-lg p-1.5 text-[#1d2b25]/70 hover:bg-[#f3f0ea] hover:text-[#0f7a55]"
                      title="Edit proyek"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      type="button"
                      disabled={busyId === proj.id}
                      onClick={() => handleDelete(proj)}
                      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-40"
                      title="Hapus proyek"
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
