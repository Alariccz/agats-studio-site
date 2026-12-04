import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validation";
import { authenticateAdmin } from "@/lib/auth-server";
import { getSessionCookieOptions, signAdminSession } from "@/lib/auth";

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
