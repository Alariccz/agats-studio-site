import { eq } from "drizzle-orm";
import { getDb, hasDatabase } from "@/db";
import { adminUsers } from "@/db/schema";
import { verifyPassword } from "@/lib/password";
import type { AdminSession } from "@/lib/auth";

export async function authenticateAdmin(
  emailInput: string,
  password: string
): Promise<AdminSession | null> {
  const email = emailInput.trim().toLowerCase();

  if (hasDatabase()) {
    const db = getDb();
    const rows = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.email, email))
      .limit(1);

    if (rows.length > 0) {
      const user = rows[0];
      if (!verifyPassword(password, user.passwordHash)) return null;
      return {
        sub: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      };
    }
  }

  // Fallback to env credentials (useful for local dev or initial bootstrap)
  const envEmail = (process.env.ADMIN_EMAIL || "admin@agats.studio").toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD || "changeme123";
  const envName = process.env.ADMIN_NAME || "Agats Admin";

  if (email === envEmail && password === envPassword) {
    return {
      sub: "env-admin",
      email: envEmail,
      name: envName,
      role: "admin",
    };
  }

  return null;
}
