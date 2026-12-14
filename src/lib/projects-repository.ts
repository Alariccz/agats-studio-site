import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { asc, eq } from "drizzle-orm";
import { assertLocalStoreAllowed, getDb, hasDatabase } from "@/db";
import { projects, type ProjectRow } from "@/db/schema";
import type { ProjectItem } from "@/lib/content";
import { isPlaceholderProject } from "@/lib/placeholders";
import { slugify, type ProjectInput, type ProjectUpdateInput } from "@/lib/validation";

export interface ManagedProject extends ProjectItem {
  featured: boolean;
  active: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

const LOCAL_DATA_DIR = path.join(process.cwd(), ".local-data");
const LOCAL_PROJECTS_FILE = path.join(LOCAL_DATA_DIR, "projects.json");

function rowToProject(row: ProjectRow): ManagedProject {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    summary: row.summary,
    tags: row.tags,
    palette: row.palette,
    photo: row.photo ?? undefined,
    accentLabel: row.accentLabel,
    metrics: row.metrics,
    liveUrl: row.liveUrl ?? undefined,
    year: row.year || undefined,
    challenge: row.challenge || undefined,
    solution: row.solution || undefined,
    outcome: row.outcome || undefined,
    gallery: row.gallery?.length ? row.gallery : undefined,
    featured: row.featured,
    active: row.active,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

async function readLocalProjects(): Promise<ManagedProject[]> {
  const mode = assertLocalStoreAllowed("projects", "read");
  if (mode === "build-prerender") return [];

  try {
    const raw = await fs.readFile(LOCAL_PROJECTS_FILE, "utf8");
    const parsed = JSON.parse(raw) as ManagedProject[];
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // First run: start empty (no placeholder seeding)
  }
  return [];
}

async function writeLocalProjects(items: ManagedProject[]): Promise<void> {
  assertLocalStoreAllowed("projects", "write");
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(LOCAL_PROJECTS_FILE, JSON.stringify(items, null, 2), "utf8");
}

function sortProjects(items: ManagedProject[]): ManagedProject[] {
  return [...items].sort((a, b) => {
    if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
    return a.createdAt.localeCompare(b.createdAt);
  });
}

export async function listProjects(onlyActive = false): Promise<ManagedProject[]> {
  if (hasDatabase()) {
    const db = getDb();
    const rows = onlyActive
      ? await db
          .select()
          .from(projects)
          .where(eq(projects.active, true))
          .orderBy(asc(projects.sortOrder), asc(projects.createdAt))
      : await db
          .select()
          .from(projects)
          .orderBy(asc(projects.sortOrder), asc(projects.createdAt));

    return rows.map(rowToProject);
  }

  const items = await readLocalProjects();
  return sortProjects(onlyActive ? items.filter((p) => p.active) : items);
}

export function getProjectSlug(project: Pick<ProjectItem, "id" | "name">): string {
  return slugify(project.name) || project.id;
}

export async function getActiveProjects(): Promise<ManagedProject[]> {
  const active = await listProjects(true);
  return active.filter((p) => !isPlaceholderProject(p));
}

export async function getProjectBySlug(
  slug: string,
  includeInactive = false
): Promise<ManagedProject | null> {
  const all = includeInactive
    ? await listProjects(false)
    : await getActiveProjects();
  const normalized = slug.toLowerCase();
  return (
    all.find(
      (p) =>
        p.id.toLowerCase() === normalized ||
        getProjectSlug(p).toLowerCase() === normalized
    ) ?? null
  );
}

export async function createProject(input: ProjectInput): Promise<ManagedProject> {
  if (hasDatabase()) {
    const db = getDb();
    if (input.featured) {
      await db
        .update(projects)
        .set({ featured: false })
        .where(eq(projects.featured, true));
    }
    const existing = await db.select({ id: projects.id }).from(projects);
    const sortOrder = input.sortOrder ?? existing.length;

    const [inserted] = await db
      .insert(projects)
      .values({
        name: input.name,
        category: input.category,
        summary: input.summary,
        tags: input.tags,
        palette: input.palette,
        photo: input.photo || null,
        accentLabel: input.accentLabel,
        metrics: input.metrics,
        liveUrl: input.liveUrl || null,
        year: input.year ?? "",
        challenge: input.challenge ?? "",
        solution: input.solution ?? "",
        outcome: input.outcome ?? "",
        gallery: input.gallery ?? [],
        featured: input.featured,
        active: input.active,
        sortOrder,
      })
      .returning();

    return rowToProject(inserted);
  }

  assertLocalStoreAllowed("projects", "write");
  const items = await readLocalProjects();
  const now = new Date().toISOString();
  const base = input.featured
    ? items.map((p) => ({ ...p, featured: false }))
    : items;

  const created: ManagedProject = {
    id: randomUUID(),
    name: input.name,
    category: input.category,
    summary: input.summary,
    tags: input.tags,
    palette: input.palette,
    photo: input.photo || undefined,
    accentLabel: input.accentLabel,
    metrics: input.metrics,
    liveUrl: input.liveUrl || undefined,
    year: input.year || undefined,
    challenge: input.challenge || undefined,
    solution: input.solution || undefined,
    outcome: input.outcome || undefined,
    gallery: input.gallery?.length ? input.gallery : undefined,
    featured: input.featured,
    active: input.active,
    sortOrder: input.sortOrder ?? items.length,
    createdAt: now,
    updatedAt: now,
  };
  await writeLocalProjects([...base, created]);
  return created;
}

export async function updateProject(
  id: string,
  input: ProjectUpdateInput
): Promise<ManagedProject | null> {
  if (hasDatabase()) {
    const db = getDb();
    if (input.featured) {
      await db
        .update(projects)
        .set({ featured: false })
        .where(eq(projects.featured, true));
    }

    const patch: Partial<typeof projects.$inferInsert> = {
      updatedAt: new Date(),
    };
    if (input.name !== undefined) patch.name = input.name;
    if (input.category !== undefined) patch.category = input.category;
    if (input.summary !== undefined) patch.summary = input.summary;
    if (input.tags !== undefined) patch.tags = input.tags;
    if (input.palette !== undefined) patch.palette = input.palette;
    if (input.photo !== undefined) patch.photo = input.photo || null;
    if (input.accentLabel !== undefined) patch.accentLabel = input.accentLabel;
    if (input.metrics !== undefined) patch.metrics = input.metrics;
    if (input.liveUrl !== undefined) patch.liveUrl = input.liveUrl || null;
    if (input.year !== undefined) patch.year = input.year;
    if (input.challenge !== undefined) patch.challenge = input.challenge;
    if (input.solution !== undefined) patch.solution = input.solution;
    if (input.outcome !== undefined) patch.outcome = input.outcome;
    if (input.gallery !== undefined) patch.gallery = input.gallery;
    if (input.featured !== undefined) patch.featured = input.featured;
    if (input.active !== undefined) patch.active = input.active;
    if (input.sortOrder !== undefined) patch.sortOrder = input.sortOrder;

    const [updated] = await db
      .update(projects)
      .set(patch)
      .where(eq(projects.id, id))
      .returning();

    return updated ? rowToProject(updated) : null;
  }

  assertLocalStoreAllowed("projects", "write");
  const items = await readLocalProjects();
  const idx = items.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const cur = items[idx];
  const updated: ManagedProject = {
    ...cur,
    name: input.name ?? cur.name,
    category: input.category ?? cur.category,
    summary: input.summary ?? cur.summary,
    tags: input.tags ?? cur.tags,
    palette: input.palette ?? cur.palette,
    photo: input.photo !== undefined ? input.photo || undefined : cur.photo,
    accentLabel: input.accentLabel ?? cur.accentLabel,
    metrics: input.metrics ?? cur.metrics,
    liveUrl: input.liveUrl !== undefined ? input.liveUrl || undefined : cur.liveUrl,
    year: input.year !== undefined ? input.year || undefined : cur.year,
    challenge:
      input.challenge !== undefined ? input.challenge || undefined : cur.challenge,
    solution:
      input.solution !== undefined ? input.solution || undefined : cur.solution,
    outcome:
      input.outcome !== undefined ? input.outcome || undefined : cur.outcome,
    gallery:
      input.gallery !== undefined
        ? input.gallery.length
          ? input.gallery
          : undefined
        : cur.gallery,
    featured: input.featured ?? cur.featured,
    active: input.active ?? cur.active,
    sortOrder: input.sortOrder ?? cur.sortOrder,
    updatedAt: new Date().toISOString(),
  };

  const next = items.map((p, i) => {
    if (i === idx) return updated;
    if (input.featured) return { ...p, featured: false };
    return p;
  });

  await writeLocalProjects(next);
  return updated;
}

export async function deleteProject(id: string): Promise<boolean> {
  if (hasDatabase()) {
    const db = getDb();
    const deleted = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning({ id: projects.id });
    return deleted.length > 0;
  }

  assertLocalStoreAllowed("projects", "write");
  const items = await readLocalProjects();
  const next = items.filter((p) => p.id !== id);
  if (next.length === items.length) return false;
  await writeLocalProjects(next);
  return true;
}
