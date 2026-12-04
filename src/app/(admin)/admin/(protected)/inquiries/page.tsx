import React from "react";
import { listInquiries } from "@/lib/inquiries-repository";
import { InquiriesClient } from "@/components/admin/InquiriesClient";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const inquiries = await listInquiries();
  return <InquiriesClient initialInquiries={inquiries} />;
}
