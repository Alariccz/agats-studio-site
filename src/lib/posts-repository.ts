import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { and, desc, eq, ne } from "drizzle-orm";
import { assertLocalStoreAllowed, getDb, hasDatabase } from "@/db";
import {
  posts,
  type PostContentType,
  type PostRow,
  type PostStatus,
} from "@/db/schema";
import { BLOG_POSTS, type BlogPost } from "@/lib/content";
import {
  estimateReadingMinutes,
  type PostInput,
  type PostUpdateInput,
} from "@/lib/validation";

export interface ManagedPost extends BlogPost {
  contentType: PostContentType;
  status: PostStatus;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ListPostsFilter {
  contentType?: PostContentType | "all";
  status?: PostStatus | "all";
  category?: string;
  search?: string;
}

const LOCAL_DATA_DIR = path.join(process.cwd(), ".local-data");
const LOCAL_POSTS_FILE = path.join(LOCAL_DATA_DIR, "posts.json");

function defaultSeedPosts(): ManagedPost[] {
  const now = new Date().toISOString();
  return BLOG_POSTS.map((post, idx) => ({
    ...post,
    contentType:
      post.type.toLowerCase().includes("berita") ||
      post.type.toLowerCase().includes("news")
        ? "news"
        : "article",
    status: "published" as const,
    featured: idx === 0,
    createdAt: now,
    updatedAt: now,
  }));
}

const POST_SUMMARY_COLUMNS = {
  id: posts.id,
  slug: posts.slug,
  contentType: posts.contentType,
  status: posts.status,
  featured: posts.featured,
  title: posts.title,
  excerpt: posts.excerpt,
  titleId: posts.titleId,
  excerptId: posts.excerptId,
  type: posts.type,
  categories: posts.categories,
  date: posts.date,
  readingMinutes: posts.readingMinutes,
  author: posts.author,
  palette: posts.palette,
  photo: posts.photo,
  createdAt: posts.createdAt,
  updatedAt: posts.updatedAt,
} as const;

type PostSummaryRow = Omit<PostRow, "body" | "bodyId" | "sources">;

function rowToManagedPost(row: PostRow): ManagedPost {
  return {
    id: row.id,
    slug: row.slug,
    contentType: row.contentType,
    status: row.status,
    featured: row.featured,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body,
    titleId: row.titleId,
    excerptId: row.excerptId,
    bodyId: row.bodyId,
    type: row.type,
    categories: row.categories,
    date: row.date,
    readTime: `${row.readingMinutes} menit baca`,
    readingMinutes: row.readingMinutes,
    author: row.author,
    palette: row.palette,
    photo: row.photo ?? undefined,
    sources: row.sources,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function summaryRowToManagedPost(row: PostSummaryRow): ManagedPost {
  return {
    id: row.id,
    slug: row.slug,
    contentType: row.contentType,
    status: row.status,
    featured: row.featured,
    title: row.title,
    excerpt: row.excerpt,
    body: [],
    titleId: row.titleId,
    excerptId: row.excerptId,
    bodyId: [],
    type: row.type,
    categories: row.categories,
    date: row.date,
    readTime: `${row.readingMinutes} menit baca`,
    readingMinutes: row.readingMinutes,
    author: row.author,
    palette: row.palette,
    photo: row.photo ?? undefined,
    sources: [],
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function stripPostBodies(post: ManagedPost): ManagedPost {
  return {
    ...post,
    body: [],
    bodyId: [],
    sources: [],
  };
}

async function readLocalPosts(): Promise<ManagedPost[]> {
  const mode = assertLocalStoreAllowed("posts", "read");
  if (mode === "build-prerender") {
    return defaultSeedPosts();
  }

  try {
    const raw = await fs.readFile(LOCAL_POSTS_FILE, "utf8");
    const parsed = JSON.parse(raw) as ManagedPost[];
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // First run: seed from static BLOG_POSTS
  }
  const seeded = defaultSeedPosts();
  try {
    await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
    await fs.writeFile(LOCAL_POSTS_FILE, JSON.stringify(seeded, null, 2), "utf8");
  } catch {
    // Ignore read-only fs in local dev
  }
  return seeded;
}

async function writeLocalPosts(items: ManagedPost[]): Promise<void> {
  assertLocalStoreAllowed("posts", "write");
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(LOCAL_POSTS_FILE, JSON.stringify(items, null, 2), "utf8");
}

function sortPosts(items: ManagedPost[]): ManagedPost[] {
  return [...items].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return b.createdAt.localeCompare(a.createdAt);
  });
}

function applyFilters(items: ManagedPost[], filter?: ListPostsFilter): ManagedPost[] {
  if (!filter) return sortPosts(items);
  const q = filter.search?.trim().toLowerCase();
  return sortPosts(
    items.filter((post) => {
      if (filter.contentType && filter.contentType !== "all" && post.contentType !== filter.contentType) {
        return false;
      }
      if (filter.status && filter.status !== "all" && post.status !== filter.status) {
        return false;
      }
      if (filter.category && filter.category !== "Semua" && !post.categories.includes(filter.category)) {
        return false;
      }
      if (q) {
        const hay = `${post.title} ${post.titleId} ${post.excerpt} ${post.excerptId} ${post.slug} ${post.author}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
  );
}

export async function listPosts(filter?: ListPostsFilter): Promise<ManagedPost[]> {
  if (hasDatabase()) {
    const db = getDb();
    const conditions = [];
    if (filter?.contentType && filter.contentType !== "all") {
      conditions.push(eq(posts.contentType, filter.contentType));
    }
    if (filter?.status && filter.status !== "all") {
      conditions.push(eq(posts.status, filter.status));
    }
    const rows =
      conditions.length > 0
        ? await db
            .select()
            .from(posts)
            .where(and(...conditions))
            .orderBy(desc(posts.featured), desc(posts.date), desc(posts.createdAt))
        : await db
            .select()
            .from(posts)
            .orderBy(desc(posts.featured), desc(posts.date), desc(posts.createdAt));

    return applyFilters(rows.map(rowToManagedPost), filter);
  }

  const items = await readLocalPosts();
  return applyFilters(items, filter);
}

export async function getPublishedPosts(
  filter?: Omit<ListPostsFilter, "status">
): Promise<ManagedPost[]> {
  return listPosts({ ...filter, status: "published" });
}

export async function listPostSummaries(
  filter?: ListPostsFilter & { limit?: number }
): Promise<ManagedPost[]> {
  const hasJsOnlyFilter =
    Boolean(filter?.category && filter.category !== "Semua") ||
    Boolean(filter?.search?.trim());

  if (hasDatabase()) {
    const db = getDb();
    const conditions = [];
    if (filter?.contentType && filter.contentType !== "all") {
      conditions.push(eq(posts.contentType, filter.contentType));
    }
    if (filter?.status && filter.status !== "all") {
      conditions.push(eq(posts.status, filter.status));
    }

    const baseQuery =
      conditions.length > 0
        ? db
            .select(POST_SUMMARY_COLUMNS)
            .from(posts)
            .where(and(...conditions))
            .orderBy(desc(posts.featured), desc(posts.date), desc(posts.createdAt))
        : db
            .select(POST_SUMMARY_COLUMNS)
            .from(posts)
            .orderBy(desc(posts.featured), desc(posts.date), desc(posts.createdAt));

    const rows =
      filter?.limit && !hasJsOnlyFilter
        ? await baseQuery.limit(filter.limit)
        : await baseQuery;

    const mapped = applyFilters(rows.map(summaryRowToManagedPost), filter);
    return filter?.limit ? mapped.slice(0, filter.limit) : mapped;
  }

  const items = await readLocalPosts();
  const filtered = applyFilters(items, filter).map(stripPostBodies);
  return filter?.limit ? filtered.slice(0, filter.limit) : filtered;
}

export async function getPublishedPostSummaries(
  filter?: Omit<ListPostsFilter, "status"> & { limit?: number }
): Promise<ManagedPost[]> {
  return listPostSummaries({ ...filter, status: "published" });
}

export async function getRelatedPublishedPosts(
  excludeSlug: string,
  limit = 3
): Promise<ManagedPost[]> {
  if (hasDatabase()) {
    const db = getDb();
    const rows = await db
      .select(POST_SUMMARY_COLUMNS)
      .from(posts)
      .where(and(eq(posts.status, "published"), ne(posts.slug, excludeSlug)))
      .orderBy(desc(posts.featured), desc(posts.date), desc(posts.createdAt))
      .limit(limit);
    return rows.map(summaryRowToManagedPost);
  }

  const items = await readLocalPosts();
  return sortPosts(
    items.filter((p) => p.status === "published" && p.slug !== excludeSlug)
  )
    .slice(0, limit)
    .map(stripPostBodies);
}

export async function getPublishedPostSlugs(): Promise<
  { slug: string; date: string; updatedAt: string }[]
> {
  if (hasDatabase()) {
    const db = getDb();
    const rows = await db
      .select({
        slug: posts.slug,
        date: posts.date,
        updatedAt: posts.updatedAt,
      })
      .from(posts)
      .where(eq(posts.status, "published"))
      .orderBy(desc(posts.featured), desc(posts.date), desc(posts.createdAt));
    return rows.map((row) => ({
      slug: row.slug,
      date: row.date,
      updatedAt: row.updatedAt.toISOString(),
    }));
  }

  const items = await readLocalPosts();
  return sortPosts(items.filter((p) => p.status === "published")).map((p) => ({
    slug: p.slug,
    date: p.date,
    updatedAt: p.updatedAt,
  }));
}

export async function getPostBySlug(
  slug: string,
  includeDrafts = false
): Promise<ManagedPost | null> {
  if (hasDatabase()) {
    const db = getDb();
    const where = includeDrafts
      ? eq(posts.slug, slug)
      : and(eq(posts.slug, slug), eq(posts.status, "published"));
    const rows = await db.select().from(posts).where(where).limit(1);
    return rows[0] ? rowToManagedPost(rows[0]) : null;
  }

  const items = await readLocalPosts();
  const found = items.find(
    (p) => p.slug === slug && (includeDrafts || p.status === "published")
  );
  return found ?? null;
}

export async function getPostById(id: string): Promise<ManagedPost | null> {
  if (hasDatabase()) {
    const db = getDb();
    const rows = await db.select().from(posts).where(eq(posts.id, id)).limit(1);
    return rows[0] ? rowToManagedPost(rows[0]) : null;
  }

  const items = await readLocalPosts();
  return items.find((p) => p.id === id) ?? null;
}

export async function createPost(input: PostInput): Promise<ManagedPost> {
  const readingMinutes =
    input.readingMinutes ?? estimateReadingMinutes(input.body);
  const typeLabel =
    input.type && input.type.trim().length > 0
      ? input.type.trim()
      : input.contentType === "news"
        ? "News"
        : "Article";

  if (hasDatabase()) {
    const db = getDb();
    if (input.featured) {
      await db.update(posts).set({ featured: false }).where(eq(posts.featured, true));
    }
    const [inserted] = await db
      .insert(posts)
      .values({
        slug: input.slug,
        contentType: input.contentType,
        status: input.status,
        featured: input.featured,
        title: input.title,
        excerpt: input.excerpt,
        body: input.body,
        titleId: input.titleId,
        excerptId: input.excerptId,
        bodyId: input.bodyId,
        type: typeLabel,
        categories: input.categories,
        date: input.date,
        readingMinutes,
        author: input.author,
        palette: input.palette,
        photo: input.photo || null,
        sources: input.sources,
      })
      .returning();

    return rowToManagedPost(inserted);
  }

  assertLocalStoreAllowed("posts", "write");
  const items = await readLocalPosts();
  if (items.some((p) => p.slug === input.slug)) {
    throw new Error("SLUG_EXISTS");
  }

  const now = new Date().toISOString();
  const nextItems = input.featured
    ? items.map((p) => ({ ...p, featured: false }))
    : items;

  const created: ManagedPost = {
    id: randomUUID(),
    slug: input.slug,
    contentType: input.contentType,
    status: input.status,
    featured: input.featured,
    title: input.title,
    excerpt: input.excerpt,
    body: input.body,
    titleId: input.titleId,
    excerptId: input.excerptId,
    bodyId: input.bodyId,
    type: typeLabel,
    categories: input.categories,
    date: input.date,
    readTime: `${readingMinutes} menit baca`,
    readingMinutes,
    author: input.author,
    palette: input.palette,
    photo: input.photo || undefined,
    sources: input.sources,
    createdAt: now,
    updatedAt: now,
  };

  await writeLocalPosts([created, ...nextItems]);
  return created;
}

export async function updatePost(
  id: string,
  input: PostUpdateInput
): Promise<ManagedPost | null> {
  if (hasDatabase()) {
    const db = getDb();
    if (input.featured) {
      await db.update(posts).set({ featured: false }).where(eq(posts.featured, true));
    }

    const updateValues: Partial<typeof posts.$inferInsert> = {
      updatedAt: new Date(),
    };

    if (input.slug !== undefined) updateValues.slug = input.slug;
    if (input.contentType !== undefined) updateValues.contentType = input.contentType;
    if (input.status !== undefined) updateValues.status = input.status;
    if (input.featured !== undefined) updateValues.featured = input.featured;
    if (input.title !== undefined) updateValues.title = input.title;
    if (input.excerpt !== undefined) updateValues.excerpt = input.excerpt;
    if (input.body !== undefined) updateValues.body = input.body;
    if (input.titleId !== undefined) updateValues.titleId = input.titleId;
    if (input.excerptId !== undefined) updateValues.excerptId = input.excerptId;
    if (input.bodyId !== undefined) updateValues.bodyId = input.bodyId;
    if (input.type !== undefined) updateValues.type = input.type;
    if (input.categories !== undefined) updateValues.categories = input.categories;
    if (input.date !== undefined) updateValues.date = input.date;
    if (input.readingMinutes !== undefined) {
      updateValues.readingMinutes = input.readingMinutes;
    } else if (input.body !== undefined) {
      updateValues.readingMinutes = estimateReadingMinutes(input.body);
    }
    if (input.author !== undefined) updateValues.author = input.author;
    if (input.palette !== undefined) updateValues.palette = input.palette;
    if (input.photo !== undefined) updateValues.photo = input.photo || null;
    if (input.sources !== undefined) updateValues.sources = input.sources;

    const [updated] = await db
      .update(posts)
      .set(updateValues)
      .where(eq(posts.id, id))
      .returning();

    return updated ? rowToManagedPost(updated) : null;
  }

  assertLocalStoreAllowed("posts", "write");
  const items = await readLocalPosts();
  const idx = items.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  if (input.slug && items.some((p) => p.slug === input.slug && p.id !== id)) {
    throw new Error("SLUG_EXISTS");
  }

  const current = items[idx];
  const readingMinutes =
    input.readingMinutes ??
    (input.body ? estimateReadingMinutes(input.body) : current.readingMinutes);

  const updated: ManagedPost = {
    ...current,
    slug: input.slug ?? current.slug,
    contentType: input.contentType ?? current.contentType,
    status: input.status ?? current.status,
    featured: input.featured ?? current.featured,
    title: input.title ?? current.title,
    excerpt: input.excerpt ?? current.excerpt,
    body: input.body ?? current.body,
    titleId: input.titleId ?? current.titleId,
    excerptId: input.excerptId ?? current.excerptId,
    bodyId: input.bodyId ?? current.bodyId,
    type: input.type ?? current.type,
    categories: input.categories ?? current.categories,
    date: input.date ?? current.date,
    readingMinutes,
    readTime: `${readingMinutes} menit baca`,
    author: input.author ?? current.author,
    palette: input.palette ?? current.palette,
    photo: input.photo !== undefined ? input.photo || undefined : current.photo,
    sources: input.sources ?? current.sources,
    updatedAt: new Date().toISOString(),
  };

  const nextItems = items.map((p, i) => {
    if (i === idx) return updated;
    if (input.featured) return { ...p, featured: false };
    return p;
  });

  await writeLocalPosts(nextItems);
  return updated;
}

export async function deletePost(id: string): Promise<boolean> {
  if (hasDatabase()) {
    const db = getDb();
    const deleted = await db
      .delete(posts)
      .where(eq(posts.id, id))
      .returning({ id: posts.id });
    return deleted.length > 0;
  }

  assertLocalStoreAllowed("posts", "write");
  const items = await readLocalPosts();
  const nextItems = items.filter((p) => p.id !== id);
  if (nextItems.length === items.length) return false;
  await writeLocalPosts(nextItems);
  return true;
}
