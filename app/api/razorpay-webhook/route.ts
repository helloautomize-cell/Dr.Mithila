/*
 * Razorpay webhook: payment.captured -> booking alert email.
 * Set up in Razorpay under Account & Settings > Webhooks, pointing at
 * https://www.thementalhealth.in/api/razorpay-webhook/ with the same secret
 * as RAZORPAY_WEBHOOK_SECRET. See lib/booking-alert.ts.
 */

import {
  sendAlert,
  validSignature,
  type RazorpayPayment,
} from "@/lib/booking-alert";

export async function POST(req: Request): Promise<Response> {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return new Response("Not configured", { status: 503 });

  const raw = await req.text();
  if (!validSignature(raw, req.headers.get("x-razorpay-signature"), secret))
    return new Response("Bad signature", { status: 401 });

  let event: {
    event?: string;
    payload?: { payment?: { entity?: RazorpayPayment } };
  };
  try {
    event = JSON.parse(raw);
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }

  const payment = event.payload?.payment?.entity;
  if (event.event !== "payment.captured" || !payment?.id)
    return Response.json({ ok: true, ignored: event.event ?? null });

  try {
    await sendAlert(payment);
  } catch (err) {
    console.error("[razorpay-webhook] alert failed", payment.id, err);
    // A non-2xx answer makes Razorpay retry the delivery later.
    return new Response("Alert failed", { status: 500 });
  }
  return Response.json({ ok: true });
}

export function GET(): Response {
  return new Response("Method not allowed", {
    status: 405,
    headers: { Allow: "POST" },
  });
}
