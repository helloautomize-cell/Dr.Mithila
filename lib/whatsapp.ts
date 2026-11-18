import { site } from "@/lib/site-config";
import type { BookingValues } from "@/lib/booking";

/*
 * WhatsApp deep link. Pre-fill pattern from site-plan section 3:
 * "Hello, I would like to book a session about [page title]. My name is "
 * Number comes from site.whatsapp (+91 91677 66941, confirmed by client).
 */
export function waHref(pageTitle?: string): string {
  const about = pageTitle ? ` about ${pageTitle}` : "";
  const text = `Hello, I would like to book a session${about}. My name is `;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/*
 * Message lines in form order. Labels mirror the ones the old notification
 * email already used (the site's own convention for this data). "yes"
 * entries are non-consent checkboxes: only included when ticked, as "Yes".
 * The consent checkbox itself is left out — it becomes the agreement line.
 * Honeypot, timer and captcha fields are never part of the message.
 */
const BOOKING_LINES: readonly [
  key: keyof BookingValues | string,
  label: string,
  kind?: "yes",
][] = [
  ["name", "Name"],
  ["mobile", "Mobile"],
  ["email", "Email"],
  ["who", "Session for"],
  ["age", "Age"],
  ["guardian", "Parent/guardian"],
  ["guardian-consent", "Guardian consent", "yes"],
  ["help", "Help with"],
  ["meet", "Meet"],
  ["when", "Preferred days/times"],
  ["city", "City/country"],
];

const VALUE_MAX = 200;
const MESSAGE_MAX = 1500;

/* Free-text hygiene: no line breaks, no WhatsApp formatting characters the
 * sender could use to break the layout, collapsed whitespace, capped. */
function clean(value: string): string {
  return value
    .replace(/[\r\n]+/g, " ")
    .replace(/[*_~`]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, VALUE_MAX);
}

/*
 * Booking request as a wa.me link: opens WhatsApp (app or web) with the
 * appointment request already written. Nothing is sent or stored by the
 * site — the visitor presses Send inside WhatsApp.
 */
export function bookingWhatsappUrl(v: BookingValues): string {
  const fields: string[] = [];
  for (const [key, label, kind] of BOOKING_LINES) {
    if (kind === "yes") {
      if (v[key] === "on") fields.push(`*${label}:* Yes`);
      continue;
    }
    const val = clean(v[key] ?? "");
    if (val) fields.push(`*${label}:* ${val}`);
  }

  const blocks = [
    `Hello ${site.doctorShort}, I would like to request an appointment.`,
    fields.join("\n"),
    v.consent === "on"
      ? `I agree to be contacted about this appointment.\nSent from ${site.domain}`
      : `Sent from ${site.domain}`,
  ];
  let message = blocks.filter(Boolean).join("\n\n");
  if (message.length > MESSAGE_MAX) {
    message = message.slice(0, MESSAGE_MAX);
    const cut = message.lastIndexOf("\n");
    if (cut > 0) message = message.slice(0, cut);
  }
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
