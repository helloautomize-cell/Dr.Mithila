/*
 * Booking alert email, sent after every captured Razorpay payment.
 *
 * Razorpay keeps each Payment Page's form answers in the payment's notes.
 * This turns a payment.captured webhook into one plain email to the clinic
 * with the patient's name, contact details and every answer, so nobody has
 * to open the Razorpay dashboard.
 *
 * Settings (Vercel environment variables, never committed):
 *   RAZORPAY_WEBHOOK_SECRET  the secret set on the webhook in Razorpay
 *   RESEND_API_KEY           API key of the email-sending account (Resend)
 *   BOOKING_ALERT_FROM       sender, e.g. "The Mental Health <bookings@send.thementalhealth.in>"
 *   BOOKING_ALERT_TO         one or more addresses, comma separated
 */

import { createHmac, timingSafeEqual } from "node:crypto";
import { FEES, rupees } from "@/lib/payments";

export interface RazorpayPayment {
  id: string;
  amount: number; // paise
  currency?: string;
  status?: string;
  method?: string;
  email?: string | null;
  contact?: string | null;
  order_id?: string | null;
  description?: string | null;
  created_at?: number; // unix seconds
  notes?: Record<string, string> | string[] | null;
}

/** Check the X-Razorpay-Signature header against the raw request body. */
export function validSignature(
  rawBody: string,
  signature: string | null,
  secret: string,
): boolean {
  if (!signature) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signature, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Which of the site's Payment Pages a payment came from, by its fixed amount. */
export function bookingType(amountPaise: number): string {
  const rs = amountPaise / 100;
  if (rs === FEES.reserve) return "In-clinic slot reservation";
  if (rs === FEES.individual.fee) return "Online individual session (45 min)";
  if (rs === FEES.couple.fee) return "Online couple or joint session (75 min)";
  return "Payment";
}

/* "preferred_day_and_time_(tue,_thu,_fri_or_sat,_3:30-7:30_pm)" ->
 * "Preferred day and time (tue, thu, fri or sat, 3:30-7:30 pm)" */
function label(key: string): string {
  const s = key.replace(/_/g, " ").replace(/\s+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function when(unix?: number): string {
  const d = unix ? new Date(unix * 1000) : new Date();
  return d.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function buildAlert(p: RazorpayPayment) {
  const notes =
    p.notes && !Array.isArray(p.notes) ? Object.entries(p.notes) : [];
  const nameEntry = notes.find(([k]) => /full_names?_of/i.test(k));
  const name = nameEntry?.[1]?.trim() || "a patient";
  const type = bookingType(p.amount);
  const amount = rupees(p.amount / 100);

  const rows: [string, string][] = [
    ["Booking", type],
    ["Amount paid", amount],
    ["Paid on", `${when(p.created_at)} IST`],
    ...notes.map(([k, v]) => [label(k), String(v ?? "")] as [string, string]),
    ["Email", p.email || "not given"],
    ["Phone", p.contact || "not given"],
    ["Razorpay payment ID", p.id],
  ];

  const subject = `New booking: ${name}, ${type}, ${amount}`;

  const text = [
    `New paid booking on thementalhealth.in`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Please confirm the slot with the patient on WhatsApp.",
  ].join("\n");

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#1f2933;line-height:1.5">
<p style="margin:0 0 12px"><b>New paid booking on thementalhealth.in</b></p>
<table cellpadding="6" cellspacing="0" style="border-collapse:collapse;max-width:560px">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="border-bottom:1px solid #e4e7eb;color:#616e7c;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="border-bottom:1px solid #e4e7eb;vertical-align:top"><b>${escapeHtml(v)}</b></td></tr>`,
  )
  .join("\n")}
</table>
<p style="margin:14px 0 0">Please confirm the slot with the patient on WhatsApp.</p>
</div>`;

  return { subject, text, html };
}

/** Send the alert through Resend's API. Throws on failure so Razorpay retries. */
export async function sendAlert(p: RazorpayPayment): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.BOOKING_ALERT_FROM;
  const to = (process.env.BOOKING_ALERT_TO || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!key || !from || !to.length)
    throw new Error("Booking alert email is not configured");

  const { subject, text, html } = buildAlert(p);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      // Razorpay may deliver the same event more than once.
      "Idempotency-Key": `rzp-${p.id}`,
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      text,
      html,
      ...(p.email ? { reply_to: p.email } : {}),
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Resend ${res.status}: ${body.slice(0, 300)}`);
  }
}
