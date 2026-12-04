import { NextResponse } from "next/server";
import { inquiryCreateSchema } from "@/lib/validation";
import { createInquiry } from "@/lib/inquiries-repository";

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
    const body = await request.json();
    const parsed = inquiryCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Data formulir tidak valid",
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
      { error: "Gagal mengirim pesan, silakan coba lagi" },
      { status: 500 }
    );
  }
}
