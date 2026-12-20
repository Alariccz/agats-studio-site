import { NextResponse } from "next/server";
import { inquiryCreateSchema } from "@/lib/validation";
import { createInquiry } from "@/lib/inquiries-repository";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const CONTACT_RATE_LIMIT = 5;
const CONTACT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

async function sendOptionalEmailNotification(payload: {
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFY_EMAIL;
  if (!apiKey || !to) return;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Agats Studio <onboarding@resend.dev>",
        to: [to],
        reply_to: payload.email,
        subject: `[Agats Contact] Pesan baru dari ${payload.name}`,
        text: [
          `Nama: ${payload.name}`,
          `Email: ${payload.email}`,
          `Telepon: ${payload.phone || "-"}`,
          "",
          "Pesan:",
          payload.message,
        ].join("\n"),
      }),
    });
  } catch (err) {
    console.error("Resend email notification failed:", err);
  }
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`contact:${ip}`, {
      limit: CONTACT_RATE_LIMIT,
      windowMs: CONTACT_WINDOW_MS,
    });

    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: "Too many messages sent. Please try again later.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSec) },
        }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Silent honeypot drop for automated spam bots
    if (typeof body?.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const parsed = inquiryCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Please check the form and try again.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const inquiry = await createInquiry(parsed.data);
    await sendOptionalEmailNotification(parsed.data);

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "We couldn't send your message. Please try again." },
      { status: 500 }
    );
  }
}
