import { eq } from "drizzle-orm";
import { getDb, hasDatabase } from "./index";
import { adminUsers, clients, posts } from "./schema";
import { BLOG_POSTS, CLIENT_LOGOS } from "../lib/content";
import { hashPassword } from "../lib/password";

async function seed() {
  if (!hasDatabase()) {
    console.error("DATABASE_URL is not set. Aborting seed.");
    process.exit(1);
  }

  const db = getDb();

  // 1. Seed default admin user
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@agats.studio").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "changeme123";
  const adminName = process.env.ADMIN_NAME || "Agats Admin";

  const existingAdmin = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, adminEmail))
    .limit(1);

  if (existingAdmin.length === 0) {
    await db.insert(adminUsers).values({
      email: adminEmail,
      name: adminName,
      passwordHash: hashPassword(adminPassword),
      role: "admin",
    });
    console.log(`Seeded admin user: ${adminEmail}`);
  } else {
    console.log(`Admin user already exists: ${adminEmail}`);
  }

  // 2. Seed existing static BLOG_POSTS
  let inserted = 0;
  for (let i = 0; i < BLOG_POSTS.length; i++) {
    const post = BLOG_POSTS[i];
    const existing = await db
      .select({ id: posts.id })
      .from(posts)
      .where(eq(posts.slug, post.slug))
      .limit(1);

    if (existing.length > 0) continue;

    await db.insert(posts).values({
      slug: post.slug,
      contentType: post.type.toLowerCase().includes("berita") || post.type.toLowerCase().includes("news")
        ? "news"
        : "article",
      status: "published",
      featured: i === 0,
      title: post.title,
      excerpt: post.excerpt,
      body: post.body,
      titleId: post.titleId,
      excerptId: post.excerptId,
      bodyId: post.bodyId,
      type: post.type,
      categories: post.categories,
      date: post.date,
      readingMinutes: post.readingMinutes,
      author: post.author,
      palette: post.palette,
      photo: post.photo ?? null,
      sources: post.sources,
    });
    inserted++;
  }

  console.log(`Seeded ${inserted} posts (skipped ${BLOG_POSTS.length - inserted} existing).`);

  // 3. Seed default clients if empty
  const existingClients = await db.select({ id: clients.id }).from(clients);
  if (existingClients.length === 0) {
    for (let i = 0; i < CLIENT_LOGOS.length; i++) {
      const c = CLIENT_LOGOS[i];
      await db.insert(clients).values({
        name: c.name,
        style: c.style,
        active: true,
        sortOrder: i,
      });
    }
    console.log(`Seeded ${CLIENT_LOGOS.length} clients.`);
  } else {
    console.log(`Clients table already has ${existingClients.length} entries, skipping.`);
  }

  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
