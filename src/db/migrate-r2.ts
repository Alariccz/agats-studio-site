import fs from "node:fs/promises";
import path from "node:path";
import { loadEnvConfig } from "@next/env";
import { eq } from "drizzle-orm";
import { getDb, hasDatabase } from "./index";
import { clients, posts, projects } from "./schema";
import { detectImageType } from "../lib/image-magic";
import { getR2Config, uploadToR2 } from "../lib/r2";

loadEnvConfig(process.cwd());

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has("--dry-run");
const INCLUDE_ALL = args.has("--all");

function resolveDownloadUrl(raw: string): string {
  const trimmed = raw.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("/")) return trimmed; // local public/ file
  // Bare Unsplash photo ID (e.g. "photo-1496181133206-80ce9b88a853")
  return `https://images.unsplash.com/${trimmed}?auto=format&fit=crop&w=1200&q=80`;
}

async function fetchImageBuffer(source: string): Promise<Buffer> {
  if (source.startsWith("/")) {
    const localPath = path.join(process.cwd(), "public", source.replace(/^\/+/, ""));
    return fs.readFile(localPath);
  }

  const res = await fetch(source, {
    headers: {
      "User-Agent": "AgatsStudio-R2-Migrator/1.0",
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

async function migrateSingleImage(
  rawPhoto: string,
  keyPrefix: string,
  r2PublicUrl: string
): Promise<string | null> {
  const trimmed = rawPhoto.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith(r2PublicUrl)) return null; // already on R2

  const downloadUrl = resolveDownloadUrl(trimmed);
  const buffer = await fetchImageBuffer(downloadUrl);
  const detected = detectImageType(buffer);
  if (!detected) {
    throw new Error(`Unsupported or invalid image format from ${downloadUrl}`);
  }

  const key = `${keyPrefix}${detected.ext}`;
  if (DRY_RUN) {
    return `${r2PublicUrl}/${key}`;
  }

  return uploadToR2({
    key,
    body: buffer,
    contentType: detected.mime,
  });
}

async function main() {
  if (!hasDatabase()) {
    console.error("ERROR: DATABASE_URL is not configured.");
    process.exit(1);
  }

  const r2 = getR2Config();
  if (!r2) {
    console.error(
      "ERROR: Cloudflare R2 env vars are incomplete. Required: R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, R2_PUBLIC_URL."
    );
    process.exit(1);
  }

  const db = getDb();
  console.log(
    `Starting Cloudflare R2 migration${DRY_RUN ? " (DRY RUN)" : ""} -> bucket "${r2.bucketName}" (${r2.publicUrl})`
  );

  // 1. Migrate all article/news cover images (posts.photo)
  const allPosts = await db
    .select({ id: posts.id, slug: posts.slug, photo: posts.photo })
    .from(posts);

  let migrated = 0;
  let skipped = 0;
  let failed = 0;

  for (const post of allPosts) {
    if (!post.photo || post.photo.trim().startsWith(r2.publicUrl)) {
      skipped++;
      continue;
    }

    try {
      const nextUrl = await migrateSingleImage(
        post.photo,
        `articles/${post.slug}`,
        r2.publicUrl
      );
      if (!nextUrl) {
        skipped++;
        continue;
      }

      if (!DRY_RUN) {
        await db
          .update(posts)
          .set({ photo: nextUrl, updatedAt: new Date() })
          .where(eq(posts.id, post.id));
      }

      migrated++;
      console.log(`[POST OK] ${post.slug} -> ${nextUrl}`);
    } catch (err) {
      failed++;
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[POST FAIL] ${post.slug}: ${msg}`);
    }
  }

  console.log(
    `\nPosts summary: ${migrated} migrated, ${skipped} skipped, ${failed} failed (total ${allPosts.length}).`
  );

  // 2. Optional: migrate projects & clients too when --all is passed
  if (INCLUDE_ALL) {
    const allProjects = await db
      .select({
        id: projects.id,
        name: projects.name,
        photo: projects.photo,
        gallery: projects.gallery,
      })
      .from(projects);

    for (const proj of allProjects) {
      const safeName = proj.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

      let nextPhoto = proj.photo;
      if (proj.photo && !proj.photo.startsWith(r2.publicUrl)) {
        try {
          const uploaded = await migrateSingleImage(
            proj.photo,
            `projects/${safeName || proj.id}-cover`,
            r2.publicUrl
          );
          if (uploaded) {
            nextPhoto = uploaded;
            console.log(`[PROJECT COVER OK] ${proj.name} -> ${uploaded}`);
          }
        } catch (err) {
          console.error(`[PROJECT COVER FAIL] ${proj.name}:`, err);
        }
      }

      const nextGallery: string[] = [];
      let galleryChanged = false;
      for (let i = 0; i < (proj.gallery ?? []).length; i++) {
        const g = proj.gallery[i];
        if (!g || g.startsWith(r2.publicUrl)) {
          nextGallery.push(g);
          continue;
        }
        try {
          const uploaded = await migrateSingleImage(
            g,
            `projects/${safeName || proj.id}-gallery-${i + 1}`,
            r2.publicUrl
          );
          nextGallery.push(uploaded ?? g);
          if (uploaded) {
            galleryChanged = true;
            console.log(`[PROJECT GALLERY OK] ${proj.name} #${i + 1} -> ${uploaded}`);
          }
        } catch (err) {
          nextGallery.push(g);
          console.error(`[PROJECT GALLERY FAIL] ${proj.name} #${i + 1}:`, err);
        }
      }

      if (!DRY_RUN && (nextPhoto !== proj.photo || galleryChanged)) {
        await db
          .update(projects)
          .set({
            photo: nextPhoto,
            gallery: nextGallery,
            updatedAt: new Date(),
          })
          .where(eq(projects.id, proj.id));
      }
    }

    const allClients = await db
      .select({ id: clients.id, name: clients.name, logoUrl: clients.logoUrl })
      .from(clients);

    for (const cl of allClients) {
      if (!cl.logoUrl || cl.logoUrl.startsWith(r2.publicUrl)) continue;
      const safeName = cl.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      try {
        const uploaded = await migrateSingleImage(
          cl.logoUrl,
          `clients/${safeName || cl.id}`,
          r2.publicUrl
        );
        if (uploaded && !DRY_RUN) {
          await db
            .update(clients)
            .set({ logoUrl: uploaded, updatedAt: new Date() })
            .where(eq(clients.id, cl.id));
          console.log(`[CLIENT LOGO OK] ${cl.name} -> ${uploaded}`);
        }
      } catch (err) {
        console.error(`[CLIENT LOGO FAIL] ${cl.name}:`, err);
      }
    }
  }

  process.exit(failed > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error("R2 migration crashed:", err);
  process.exit(1);
});
