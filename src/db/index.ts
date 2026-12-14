import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

export type Database = PostgresJsDatabase<typeof schema>;
export type LocalStoreMode = "development" | "build-prerender";

const globalForDb = globalThis as unknown as {
  __agatsDb?: Database;
  __agatsSql?: ReturnType<typeof postgres>;
  __agatsWarnedBuildStores?: Set<string>;
};

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim());
}

// Allow .local-data in dev and read-only during Next.js build prerender; fail closed in production runtime.
export function assertLocalStoreAllowed(
  storeName: string,
  operation: "read" | "write"
): LocalStoreMode {
  if (process.env.NODE_ENV !== "production") {
    return "development";
  }

  const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";
  if (isBuildPhase && operation === "read") {
    if (!globalForDb.__agatsWarnedBuildStores) {
      globalForDb.__agatsWarnedBuildStores = new Set();
    }
    if (!globalForDb.__agatsWarnedBuildStores.has(storeName)) {
      globalForDb.__agatsWarnedBuildStores.add(storeName);
      console.warn(
        `[agats] WARNING (production build phase): DATABASE_URL is not configured; using read-only build prerender fallback for "${storeName}". Production runtime will refuse to serve without DATABASE_URL.`
      );
    }
    return "build-prerender";
  }

  throw new Error(
    `DATABASE_URL is required in production (local JSON fallback disabled for "${storeName}" ${operation}).`
  );
}

export function getDb(): Database {
  if (!hasDatabase()) {
    throw new Error("DATABASE_URL is not configured.");
  }
  if (!globalForDb.__agatsDb) {
    const isBuild = process.env.NEXT_PHASE === "phase-production-build";
    const client = postgres(process.env.DATABASE_URL!, {
      max: isBuild ? 1 : 3,
      max_pipeline: 1,
      idle_timeout: 20,
      connect_timeout: 15,
      prepare: false,
    });
    globalForDb.__agatsSql = client;
    globalForDb.__agatsDb = drizzle(client, { schema });
  }
  return globalForDb.__agatsDb;
}
