"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Phone, Trash2 } from "lucide-react";
import type { InquiryStatus } from "@/db/schema";
import type { ManagedInquiry } from "@/lib/inquiries-repository";

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "Baru",
  replied: "Dibalas",
  archived: "Arsip",
};

export function InquiriesClient({
  initialInquiries,
}: {
  initialInquiries: ManagedInquiry[];
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialInquiries);
  const [filter, setFilter] = useState<"all" | InquiryStatus>("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      filter === "all" ? items : items.filter((item) => item.status === filter),
    [items, filter]
  );

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setItems((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Hapus pesan ini secara permanen?")) return;
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setItems((prev) => prev.filter((item) => item.id !== id));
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
          CONTACT INBOX
        </p>
        <h1 className="mt-1 font-headline text-4xl tracking-wide text-[#1d2b25]">
          PESAN MASUK
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["all", "new", "replied", "archived"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              filter === s
                ? "bg-[#0f7a55] text-[#f3f0ea]"
                : "border border-[#1d2b25]/15 bg-white text-[#1d2b25]/70 hover:text-[#1d2b25]"
            }`}
          >
            {s === "all" ? "Semua" : STATUS_LABELS[s]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#1d2b25]/10 bg-white px-6 py-14 text-center text-sm text-[#1d2b25]/55">
          Belum ada pesan pada filter ini.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#1d2b25]/10 bg-white p-5"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-bold text-[#1d2b25]">
                      {item.name}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                        item.status === "new"
                          ? "bg-[#ff9ec4]/45 text-[#1d2b25]"
                          : item.status === "replied"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {STATUS_LABELS[item.status]}
                    </span>
                    <span className="text-xs text-[#1d2b25]/50">
                      {new Date(item.createdAt).toLocaleString("id-ID")}
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-[#1d2b25]/75">
                    <a
                      href={`mailto:${item.email}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#0f7a55] hover:underline"
                    >
                      <Mail className="size-3.5" />
                      {item.email}
                    </a>
                    {item.phone && (
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="size-3.5" />
                        {item.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    disabled={busyId === item.id}
                    onChange={(e) =>
                      handleStatusChange(item.id, e.target.value as InquiryStatus)
                    }
                    className="rounded-lg border border-[#1d2b25]/15 bg-[#f3f0ea]/40 px-2.5 py-1.5 text-xs font-medium text-[#1d2b25] focus:border-[#0f7a55] focus:outline-none"
                  >
                    <option value="new">Baru</option>
                    <option value="replied">Dibalas</option>
                    <option value="archived">Arsip</option>
                  </select>

                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => handleDelete(item.id)}
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-40"
                    title="Hapus pesan"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>

              <p className="mt-4 rounded-xl bg-[#f3f0ea]/50 p-4 text-sm leading-relaxed whitespace-pre-wrap text-[#1d2b25]/90">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
