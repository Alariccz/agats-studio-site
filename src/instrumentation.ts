const MIN_AUTH_SECRET_LENGTH = 32;

export async function register() {
  if (process.env.NODE_ENV !== "production") {
    return;
  }

  const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";
  const isEdge = process.env.NEXT_RUNTIME === "edge";

  const issues: string[] = [];

  const authSecret = process.env.AUTH_SECRET?.trim() ?? "";
  if (!authSecret) {
    issues.push("AUTH_SECRET (missing)");
  } else if (authSecret.length < MIN_AUTH_SECRET_LENGTH) {
    issues.push(`AUTH_SECRET (must be at least ${MIN_AUTH_SECRET_LENGTH} characters)`);
  }

  if (!isEdge) {
    const dbUrl = process.env.DATABASE_URL?.trim() ?? "";
    if (!dbUrl) {
      issues.push("DATABASE_URL (missing)");
    }
  }

  if (issues.length === 0) {
    return;
  }

  if (isBuildPhase) {
    console.warn(
      `[agats] WARNING (production build phase): Missing or invalid production env vars: ${issues.join(", ")}. Production server startup will fail without them.`
    );
    return;
  }

  throw new Error(
    `[agats] Refusing to start in production: missing or invalid required environment variables: ${issues.join(", ")}.`
  );
}
