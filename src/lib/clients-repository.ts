import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { asc, eq } from "drizzle-orm";
import { getDb, hasDatabase } from "@/db";
import { clients, type ClientLogoStyle, type ClientRow } from "@/db/schema";
import { CLIENT_LOGOS } from "@/lib/content";
import type { ClientInput, ClientUpdateInput } from "@/lib/validation";

export interface ManagedClient {
  id: string;
  name: string;
  style: ClientLogoStyle;
  logoUrl?: string;
  websiteUrl?: string;
  industry: string;
  active: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

const LOCAL_DATA_DIR = path.join(process.cwd(), ".local-data");
const LOCAL_CLIENTS_FILE = path.join(LOCAL_DATA_DIR, "clients.json");

function defaultSeedClients(): ManagedClient[] {
  const now = new Date().toISOString();
  return CLIENT_LOGOS.map((c, idx) => ({
    id: `seed-client-${idx + 1}`,
    name: c.name,
    style: c.style,
    logoUrl: undefined,
    websiteUrl: undefined,
    industry: "",
    active: true,
    sortOrder: idx,
    createdAt: now,
    updatedAt: now,
  }));
}

function rowToClient(row: ClientRow): ManagedClient {
  return {
    id: row.id,
    name: row.name,
    style: row.style,
    logoUrl: row.logoUrl ?? undefined,
    websiteUrl: row.websiteUrl ?? undefined,
    industry: row.industry,
    active: row.active,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function readLocalClients(): Promise<ManagedClient[]> {
  try {
    const raw = await fs.readFile(LOCAL_CLIENTS_FILE, "utf8");
    const parsed = JSON.parse(raw) as ManagedClient[];
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // First run
  }
  const seeded = defaultSeedClients();
  try {
    await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
    await fs.writeFile(LOCAL_CLIENTS_FILE, JSON.stringify(seeded, null, 2), "utf8");
  } catch {
    // Ignore read-only fs
  }
  return seeded;
}

async function writeLocalClients(items: ManagedClient[]): Promise<void> {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(LOCAL_CLIENTS_FILE, JSON.stringify(items, null, 2), "utf8");
}

function sortClients(items: ManagedClient[]): ManagedClient[] {
  return [...items].sort((a, b) => {
    if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
    return a.createdAt.localeCompare(b.createdAt);
  });
}

export async function listClients(onlyActive = false): Promise<ManagedClient[]> {
  if (hasDatabase()) {
    const db = getDb();
    const rows = onlyActive
      ? await db
          .select()
          .from(clients)
          .where(eq(clients.active, true))
          .orderBy(asc(clients.sortOrder), asc(clients.createdAt))
      : await db
          .select()
          .from(clients)
          .orderBy(asc(clients.sortOrder), asc(clients.createdAt));

    return rows.map(rowToClient);
  }

  const items = await readLocalClients();
  return sortClients(onlyActive ? items.filter((c) => c.active) : items);
}

export async function getActiveClients(): Promise<ManagedClient[]> {
  return listClients(true);
}

export async function createClient(input: ClientInput): Promise<ManagedClient> {
  if (hasDatabase()) {
    const db = getDb();
    const existing = await db.select({ id: clients.id }).from(clients);
    const sortOrder = input.sortOrder ?? existing.length;

    const [inserted] = await db
      .insert(clients)
      .values({
        name: input.name,
        style: input.style,
        logoUrl: input.logoUrl || null,
        websiteUrl: input.websiteUrl || null,
        industry: input.industry ?? "",
        active: input.active,
        sortOrder,
      })
      .returning();

    return rowToClient(inserted);
  }

  const items = await readLocalClients();
  const now = new Date().toISOString();
  const created: ManagedClient = {
    id: randomUUID(),
    name: input.name,
    style: input.style,
    logoUrl: input.logoUrl || undefined,
    websiteUrl: input.websiteUrl || undefined,
    industry: input.industry ?? "",
    active: input.active,
    sortOrder: input.sortOrder ?? items.length,
    createdAt: now,
    updatedAt: now,
  };
  await writeLocalClients([...items, created]);
  return created;
}

export async function updateClient(
  id: string,
  input: ClientUpdateInput
): Promise<ManagedClient | null> {
  if (hasDatabase()) {
    const db = getDb();
    const patch: Partial<typeof clients.$inferInsert> = {
      updatedAt: new Date(),
    };
    if (input.name !== undefined) patch.name = input.name;
    if (input.style !== undefined) patch.style = input.style;
    if (input.logoUrl !== undefined) patch.logoUrl = input.logoUrl || null;
    if (input.websiteUrl !== undefined) patch.websiteUrl = input.websiteUrl || null;
    if (input.industry !== undefined) patch.industry = input.industry;
    if (input.active !== undefined) patch.active = input.active;
    if (input.sortOrder !== undefined) patch.sortOrder = input.sortOrder;

    const [updated] = await db
      .update(clients)
      .set(patch)
      .where(eq(clients.id, id))
      .returning();

    return updated ? rowToClient(updated) : null;
  }

  const items = await readLocalClients();
  const idx = items.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  const cur = items[idx];
  const updated: ManagedClient = {
    ...cur,
    name: input.name ?? cur.name,
    style: input.style ?? cur.style,
    logoUrl:
      input.logoUrl !== undefined ? input.logoUrl || undefined : cur.logoUrl,
    websiteUrl:
      input.websiteUrl !== undefined
        ? input.websiteUrl || undefined
        : cur.websiteUrl,
    industry: input.industry ?? cur.industry,
    active: input.active ?? cur.active,
    sortOrder: input.sortOrder ?? cur.sortOrder,
    updatedAt: new Date().toISOString(),
  };

  items[idx] = updated;
  await writeLocalClients(items);
  return updated;
}

export async function deleteClient(id: string): Promise<boolean> {
  if (hasDatabase()) {
    const db = getDb();
    const deleted = await db
      .delete(clients)
      .where(eq(clients.id, id))
      .returning({ id: clients.id });
    return deleted.length > 0;
  }

  const items = await readLocalClients();
  const next = items.filter((c) => c.id !== id);
  if (next.length === items.length) return false;
  await writeLocalClients(next);
  return true;
}
