import { loadEnvConfig } from "@next/env";
import { eq } from "drizzle-orm";
import { getDb, hasDatabase } from "./index";
import { clients, posts, projects } from "./schema";

loadEnvConfig(process.cwd());

const oldBase = (process.argv[2] || "").trim().replace(/\/+$/, "");
const newBase = (process.argv[3] || process.env.R2_PUBLIC_URL || "")
  .trim()
  .replace(/\/+$/, "");

async function main() {
  if (!hasDatabase()) {
    console.error("ERROR: DATABASE_URL is not configured.");
    process.exit(1);
  }
  if (!oldBase || !newBase) {
    console.error(
      "Usage: npm run r2:switch-domain -- <old-r2-base-url> <new-r2-base-url>"
    );
    process.exit(1);
  }

  const db = getDb();
  let updatedPosts = 0;
  let updatedProjects = 0;
  let updatedClients = 0;

  const allPosts = await db
    .select({ id: posts.id, photo: posts.photo })
    .from(posts);
  for (const p of allPosts) {
    if (p.photo && p.photo.startsWith(oldBase)) {
      await db
        .update(posts)
        .set({ photo: p.photo.replace(oldBase, newBase), updatedAt: new Date() })
        .where(eq(posts.id, p.id));
      updatedPosts++;
    }
  }

  const allProjects = await db
    .select({ id: projects.id, photo: projects.photo, gallery: projects.gallery })
    .from(projects);
  for (const proj of allProjects) {
    let changed = false;
    const nextPhoto =
      proj.photo && proj.photo.startsWith(oldBase)
        ? ((changed = true), proj.photo.replace(oldBase, newBase))
        : proj.photo;
    const nextGallery = (proj.gallery ?? []).map((g) => {
      if (g && g.startsWith(oldBase)) {
        changed = true;
        return g.replace(oldBase, newBase);
      }
      return g;
    });
    if (changed) {
      await db
        .update(projects)
        .set({ photo: nextPhoto, gallery: nextGallery, updatedAt: new Date() })
        .where(eq(projects.id, proj.id));
      updatedProjects++;
    }
  }

  const allClients = await db
    .select({ id: clients.id, logoUrl: clients.logoUrl })
    .from(clients);
  for (const cl of allClients) {
    if (cl.logoUrl && cl.logoUrl.startsWith(oldBase)) {
      await db
        .update(clients)
        .set({
          logoUrl: cl.logoUrl.replace(oldBase, newBase),
          updatedAt: new Date(),
        })
        .where(eq(clients.id, cl.id));
      updatedClients++;
    }
  }

  console.log(
    `Switched R2 URLs (${oldBase} -> ${newBase}): ${updatedPosts} posts, ${updatedProjects} projects, ${updatedClients} clients.`
  );
  process.exit(0);
}

main().catch((err) => {
  console.error("Switch R2 domain failed:", err);
  process.exit(1);
});
