import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { listInquiries } from "@/lib/inquiries-repository";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login/");
  }

  const newInquiries = await listInquiries("new");

  return (
    <div className="flex min-h-screen flex-col bg-[#f3f0ea] text-[#1d2b25] md:flex-row">
      <AdminSidebar user={session} newInquiriesCount={newInquiries.length} />
      <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
