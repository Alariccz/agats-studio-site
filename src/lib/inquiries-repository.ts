import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { desc, eq } from "drizzle-orm";
import { assertLocalStoreAllowed, getDb, hasDatabase } from "@/db";
import { inquiries, type InquiryRow, type InquiryStatus } from "@/db/schema";
import type { InquiryCreateInput } from "@/lib/validation";

export interface ManagedInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
  updatedAt: string;
}

const LOCAL_DATA_DIR = path.join(process.cwd(), ".local-data");
const LOCAL_INQUIRIES_FILE = path.join(LOCAL_DATA_DIR, "inquiries.json");

function rowToInquiry(row: InquiryRow): ManagedInquiry {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    message: row.message,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function readLocalInquiries(): Promise<ManagedInquiry[]> {
  const mode = assertLocalStoreAllowed("inquiries", "read");
  if (mode === "build-prerender") return [];

  try {
    const raw = await fs.readFile(LOCAL_INQUIRIES_FILE, "utf8");
    const parsed = JSON.parse(raw) as ManagedInquiry[];
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // No inquiries yet
  }
  return [];
}

async function writeLocalInquiries(items: ManagedInquiry[]): Promise<void> {
  assertLocalStoreAllowed("inquiries", "write");
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(LOCAL_INQUIRIES_FILE, JSON.stringify(items, null, 2), "utf8");
}

export async function listInquiries(
  status?: InquiryStatus | "all"
): Promise<ManagedInquiry[]> {
  if (hasDatabase()) {
    const db = getDb();
    const rows =
      status && status !== "all"
        ? await db
            .select()
            .from(inquiries)
            .where(eq(inquiries.status, status))
            .orderBy(desc(inquiries.createdAt))
        : await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));

    return rows.map(rowToInquiry);
  }

  const items = await readLocalInquiries();
  const filtered =
    status && status !== "all"
      ? items.filter((item) => item.status === status)
      : items;
  return filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createInquiry(
  input: InquiryCreateInput
): Promise<ManagedInquiry> {
  if (hasDatabase()) {
    const db = getDb();
    const [inserted] = await db
      .insert(inquiries)
      .values({
        name: input.name,
        email: input.email,
        phone: input.phone ?? "",
        message: input.message,
        status: "new",
      })
      .returning();

    return rowToInquiry(inserted);
  }

  assertLocalStoreAllowed("inquiries", "write");
  const items = await readLocalInquiries();
  const now = new Date().toISOString();
  const created: ManagedInquiry = {
    id: randomUUID(),
    name: input.name,
    email: input.email,
    phone: input.phone ?? "",
    message: input.message,
    status: "new",
    createdAt: now,
    updatedAt: now,
  };
  await writeLocalInquiries([created, ...items]);
  return created;
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus
): Promise<ManagedInquiry | null> {
  if (hasDatabase()) {
    const db = getDb();
    const [updated] = await db
      .update(inquiries)
      .set({ status, updatedAt: new Date() })
      .where(eq(inquiries.id, id))
      .returning();
    return updated ? rowToInquiry(updated) : null;
  }

  assertLocalStoreAllowed("inquiries", "write");
  const items = await readLocalInquiries();
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) return null;
  const updated: ManagedInquiry = {
    ...items[idx],
    status,
    updatedAt: new Date().toISOString(),
  };
  items[idx] = updated;
  await writeLocalInquiries(items);
  return updated;
}

export async function deleteInquiry(id: string): Promise<boolean> {
  if (hasDatabase()) {
    const db = getDb();
    const deleted = await db
      .delete(inquiries)
      .where(eq(inquiries.id, id))
      .returning({ id: inquiries.id });
    return deleted.length > 0;
  }

  assertLocalStoreAllowed("inquiries", "write");
  const items = await readLocalInquiries();
  const next = items.filter((i) => i.id !== id);
  if (next.length === items.length) return false;
  await writeLocalInquiries(next);
  return true;
}
