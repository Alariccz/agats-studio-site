"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock, Mail } from "lucide-react";
import { getSafeAdminRedirect } from "@/lib/safe-redirect";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = getSafeAdminRedirect(searchParams.get("next"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login gagal. Periksa email dan password.");
        return;
      }
      router.push(nextUrl);
      router.refresh();
    } catch {
      setError("Koneksi gagal. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f3f0ea] px-4 py-12 text-[#1d2b25]">
      <div className="w-full max-w-md rounded-3xl border border-[#1d2b25]/15 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#0f7a55] uppercase">
              AGATS STUDIO
            </p>
            <h1 className="mt-1 font-headline text-4xl tracking-wide text-[#1d2b25]">
              ADMIN PANEL
            </h1>
          </div>
          <div className="flex size-11 items-center justify-center rounded-2xl bg-[#0f7a55]/10 text-[#0f7a55]">
            <Lock className="size-5" />
          </div>
        </div>

        <p className="mb-6 text-sm text-[#1d2b25]/70">
          Masuk untuk mengelola berita, artikel, dan pesan dari calon klien.
        </p>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-semibold tracking-wider text-[#1d2b25]/80 uppercase"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#1d2b25]/45" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full rounded-xl border border-[#1d2b25]/20 bg-[#f3f0ea]/40 py-2.5 pr-4 pl-10 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-semibold tracking-wider text-[#1d2b25]/80 uppercase"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#1d2b25]/45" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#1d2b25]/20 bg-[#f3f0ea]/40 py-2.5 pr-4 pl-10 text-sm text-[#1d2b25] focus:border-[#0f7a55] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-xl bg-[#0f7a55] px-4 py-3 text-sm font-semibold text-[#f3f0ea] transition-colors hover:bg-[#0c6344] disabled:opacity-60"
          >
            {loading ? "Memverifikasi..." : "Masuk ke Dashboard"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#1d2b25]/10 pt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1d2b25]/65 transition-colors hover:text-[#0f7a55]"
          >
            <ArrowLeft className="size-3.5" />
            Kembali ke Website Utama
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f3f0ea] text-sm text-[#1d2b25]/70">
          Memuat halaman login...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
