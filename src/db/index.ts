import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

export type Database = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as {
  __agatsDb?: Database;
  __agatsSql?: ReturnType<typeof postgres>;
};

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim());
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
