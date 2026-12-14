const DEFAULT_ADMIN_REDIRECT = "/admin/";

// Whitelist post-login redirects strictly to internal /admin/ routes (excluding /admin/login).
export function getSafeAdminRedirect(raw: string | null | undefined): string {
  if (!raw || typeof raw !== "string") {
    return DEFAULT_ADMIN_REDIRECT;
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return DEFAULT_ADMIN_REDIRECT;
  }

  if (
    trimmed.startsWith("//") ||
    trimmed.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(trimmed)
  ) {
    return DEFAULT_ADMIN_REDIRECT;
  }

  if (trimmed !== "/admin" && !trimmed.startsWith("/admin/")) {
    return DEFAULT_ADMIN_REDIRECT;
  }

  try {
    const parsed = new URL(trimmed, "http://localhost");
    if (parsed.origin !== "http://localhost") {
      return DEFAULT_ADMIN_REDIRECT;
    }

    const { pathname, search, hash } = parsed;
    if (pathname !== "/admin" && !pathname.startsWith("/admin/")) {
      return DEFAULT_ADMIN_REDIRECT;
    }

    if (pathname === "/admin/login" || pathname.startsWith("/admin/login/")) {
      return DEFAULT_ADMIN_REDIRECT;
    }

    return `${pathname}${search}${hash}`;
  } catch {
    return DEFAULT_ADMIN_REDIRECT;
  }
}
