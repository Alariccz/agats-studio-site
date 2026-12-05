"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  ExternalLink,
  FilePlus2,
  FileText,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  X,
} from "lucide-react";
import type { AdminSession } from "@/lib/auth";

const NAV_ITEMS = [
  { href: "/admin/", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/posts/", label: "Berita & Artikel", icon: FileText, exact: false },
  { href: "/admin/posts/new/", label: "Buat Konten", icon: FilePlus2, exact: true },
  { href: "/admin/projects/", label: "Portfolio / Work", icon: Briefcase, exact: false },
  { href: "/admin/clients/", label: "Klien", icon: Building2, exact: false },
  { href: "/admin/inquiries/", label: "Pesan Masuk", icon: Mail, exact: false },
];

export function AdminSidebar({
  user,
  newInquiriesCount,
}: {
  user: AdminSession;
  newInquiriesCount: number;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;

  const isActive = (href: string, exact: boolean) => {
    if (exact) return normalizedPath === href;
    if (href === "/admin/posts/" && normalizedPath === "/admin/posts/new/") {
      return false;
    }
    return normalizedPath.startsWith(href);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login/");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <Link href="/admin/" className="block" onClick={() => setMobileOpen(false)}>
            <p className="text-[11px] font-semibold tracking-widest text-[#ff9ec4] uppercase">
              AGATS CMS
            </p>
            <p className="font-headline text-2xl tracking-wider text-[#f3f0ea]">
              ADMIN PANEL
            </p>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-[#f3f0ea]/70 hover:bg-white/10 md:hidden"
            aria-label="Tutup menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="mt-4 space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#0f7a55] text-[#f3f0ea]"
                    : "text-[#f3f0ea]/75 hover:bg-white/10 hover:text-[#f3f0ea]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="size-4" />
                  {item.label}
                </span>
                {item.href === "/admin/inquiries/" && newInquiriesCount > 0 && (
                  <span className="rounded-full bg-[#ff9ec4] px-2 py-0.5 text-[11px] font-bold text-[#1d2b25]">
                    {newInquiriesCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 rounded-xl bg-white/5 px-3 py-2.5">
          <p className="truncate text-xs font-semibold text-[#f3f0ea]">
            {user.name}
          </p>
          <p className="truncate text-[11px] text-[#f3f0ea]/60">{user.email}</p>
        </div>

        <div className="space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#f3f0ea]/75 transition-colors hover:bg-white/10 hover:text-[#f3f0ea]"
          >
            <ExternalLink className="size-3.5" />
            Lihat Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-red-300 transition-colors hover:bg-red-500/15 hover:text-red-200 disabled:opacity-50"
          >
            <LogOut className="size-3.5" />
            {loggingOut ? "Keluar..." : "Keluar"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#1d2b25]/10 bg-[#1d2b25] px-4 py-3 text-[#f3f0ea] md:hidden">
        <span className="font-headline text-xl tracking-wider">AGATS ADMIN</span>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-1.5 text-[#f3f0ea] hover:bg-white/10"
          aria-label="Buka menu"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="w-64 bg-[#1d2b25] shadow-xl">{navContent}</div>
          <button
            type="button"
            aria-label="Tutup backdrop"
            className="flex-1 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Desktop fixed sidebar */}
      <aside className="hidden w-64 shrink-0 bg-[#1d2b25] md:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>
    </>
  );
}
