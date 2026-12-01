import { NextResponse } from "next/server";
import { Resend } from "resend";

// Inbound mail for ai-rest-of-us.app lands in Resend (MX -> Resend receiving),
// Resend calls this webhook with `email.received`, and we forward the message
// to Mike's inbox.
//
// Env (Vercel):
//   RESEND_API_KEY          already set for the checklist / contact routes
//   RESEND_WEBHOOK_SECRET   the webhook's signing secret (whsec_...) from Resend
//   INBOUND_FORWARD_TO      where to forward (comma-separated for several)
//   INBOUND_FORWARD_FROM    optional; must be on a Resend-verified sending domain

const FROM =
  process.env.INBOUND_FORWARD_FROM ||
  "AI for the Rest of Us <forward@coloradoappsco.com>";

export async function POST(request: Request) {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  const to = process.env.INBOUND_FORWARD_TO?.split(",").map((s) => s.trim()).filter(Boolean);
  if (!secret || !to?.length || !process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const payload = await request.text();

  // Only Resend can trigger a forward: verify the Svix signature on the raw body.
  let event: { type: string; data: { email_id?: string } };
  try {
    event = resend.webhooks.verify({
      payload,
      headers: {
        id: request.headers.get("svix-id") ?? "",
        timestamp: request.headers.get("svix-timestamp") ?? "",
        signature: request.headers.get("svix-signature") ?? "",
      },
      webhookSecret: secret,
    }) as typeof event;
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  if (event.type !== "email.received" || !event.data.email_id) {
    return NextResponse.json({ ignored: true });
  }

  const { data, error } = await resend.emails.receiving.forward({
    emailId: event.data.email_id,
    to,
    from: FROM,
  });

  if (error) {
    console.error("[resend-inbound] forward failed", error);
    // 500 so Resend retries.
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ forwarded: true, id: data?.id });
}
