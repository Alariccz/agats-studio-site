import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validation";
import { authenticateAdmin } from "@/lib/auth-server";
import { getSessionCookieOptions, signAdminSession } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const LOGIN_RATE_LIMIT = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Input tidak valid" },
        { status: 400 }
      );
    }

    const ip = getClientIp(request);
    const normalizedEmail = parsed.data.email.trim().toLowerCase();
    const rl = checkRateLimit(`login:${ip}:${normalizedEmail}`, {
      limit: LOGIN_RATE_LIMIT,
      windowMs: LOGIN_WINDOW_MS,
    });

    if (!rl.allowed) {
      return NextResponse.json(
        {
          error:
            "Terlalu banyak percobaan login. Silakan coba lagi dalam beberapa menit.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSec) },
        }
      );
    }

    const session = await authenticateAdmin(
      parsed.data.email,
      parsed.data.password
    );

    if (!session) {
      return NextResponse.json(
        { error: "Email atau password salah" },
        { status: 401 }
      );
    }

    const token = await signAdminSession(session);
    const response = NextResponse.json({ user: session });
    response.cookies.set({ ...getSessionCookieOptions(), value: token });
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server" },
      { status: 500 }
    );
  }
}
