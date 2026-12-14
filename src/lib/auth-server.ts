import { createHash, timingSafeEqual } from "node:crypto";
import { eq } from "drizzle-orm";
import { getDb, hasDatabase } from "@/db";
import { adminUsers } from "@/db/schema";
import { verifyPassword } from "@/lib/password";
import type { AdminSession } from "@/lib/auth";

function constantTimeEqual(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a, "utf8").digest();
  const hashB = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(hashA, hashB);
}

export async function authenticateAdmin(
  emailInput: string,
  password: string
): Promise<AdminSession | null> {
  const email = emailInput.trim().toLowerCase();

  if (hasDatabase()) {
    const db = getDb();
    const anyAdmin = await db
      .select({ id: adminUsers.id })
      .from(adminUsers)
      .limit(1);

    if (anyAdmin.length > 0) {
      const rows = await db
        .select()
        .from(adminUsers)
        .where(eq(adminUsers.email, email))
        .limit(1);

      if (rows.length === 0) return null;
      const user = rows[0];
      if (!verifyPassword(password, user.passwordHash)) return null;
      if (user.role !== "admin" && user.role !== "editor") return null;

      return {
        sub: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      };
    }
  } else if (process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL is required in production for authentication.");
  }

  // Bootstrap-only env credentials: active only when admin_users table is empty (or dev without DB)
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD;
  const envName = process.env.ADMIN_NAME?.trim() || "Agats Admin";

  if (!envEmail || !envPassword) {
    return null;
  }

  const emailMatch = constantTimeEqual(email, envEmail);
  const passMatch = constantTimeEqual(password, envPassword);

  if (emailMatch && passMatch) {
    return {
      sub: "env-admin",
      email: envEmail,
      name: envName,
      role: "admin",
    };
  }

  return null;
}
