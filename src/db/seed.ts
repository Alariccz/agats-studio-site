import { eq } from "drizzle-orm";
import { getDb, hasDatabase } from "./index";
import { adminUsers, posts } from "./schema";
import { BLOG_POSTS } from "../lib/content";
import { hashPassword } from "../lib/password";

async function seed() {
  if (!hasDatabase()) {
    console.error("DATABASE_URL is not set. Aborting seed.");
    process.exit(1);
  }

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME?.trim() || "Agats Admin";

  if (!adminEmail || !adminPassword) {
    console.error(
      "ADMIN_EMAIL and ADMIN_PASSWORD environment variables are required for seeding. Aborting."
    );
    process.exit(1);
  }

  const db = getDb();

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
      contentType:
        post.type.toLowerCase().includes("berita") ||
        post.type.toLowerCase().includes("news")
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

  console.log(
    `Seeded ${inserted} posts (skipped ${BLOG_POSTS.length - inserted} existing).`
  );

  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
