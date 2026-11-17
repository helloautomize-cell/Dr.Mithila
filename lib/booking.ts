/*
 * Shared booking-form logic, used by the client submit handler and by the
 * no-JS Server Action fallback. Pure functions only — no "use server" here.
 */

export type BookingValues = Record<string, string>;

export const BOOKING_FIELDS = [
  "name",
  "mobile",
  "email",
  "who",
  "age",
  "guardian",
  "help",
  "meet",
  "when",
  "city",
] as const;

const CHILD_OR_TEEN = new Set(["My child under 12", "My teenager 12 to 17"]);

/* Pull the message fields (plus checkbox states for validation) out of
 * FormData. Honeypot and timing-trap fields are deliberately left out. */
export function bookingValuesFrom(fd: FormData): BookingValues {
  const v: BookingValues = {};
  for (const f of BOOKING_FIELDS)
    v[f] = String(fd.get(f) ?? "")
      .trim()
      .slice(0, 400);
  v["guardian-consent"] = fd.get("guardian-consent") === "on" ? "on" : "";
  v.consent = fd.get("consent") === "on" ? "on" : "";
  return v;
}

/* True when the submission smells like a bot: filled honeypot or a form
 * completed under 3s after render (only checked when the timer field was
 * rendered by the client). Callers treat these as fake success. */
export function isSpam(fd: FormData): boolean {
  if (
    String(fd.get("company") ?? "")
      .trim() !== ""
  )
    return true;
  const started = Number(fd.get("started"));
  return Number.isFinite(started) && started > 0 && Date.now() - started < 3000;
}

/* The validation rules that used to live only inside the Server Action.
 * Messages are verbatim so the existing error UI reads the same. */
export function validateBooking(v: BookingValues): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!v.name) errors.name = "Please tell us your name.";
  if (!/^[0-9+()\-\s.]{7,20}$/.test(v.mobile))
    errors.mobile = "Please give a mobile number we can call or WhatsApp.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
    errors.email = "Please check the email address.";
  if (v.age && !/^\d{1,3}$/.test(v.age))
    errors.age = "Age should be a number in years.";

  const under18 =
    CHILD_OR_TEEN.has(v.who) || (v.age !== "" && Number(v.age) < 18);
  if (under18) {
    if (!v.guardian)
      errors.guardian = "Please give the parent or guardian's name.";
    if (v["guardian-consent"] !== "on")
      errors["guardian-consent"] =
        "Please tick the guardian consent box for a young person.";
  }
  if (v.consent !== "on")
    errors.consent = "Please tick the consent box so we may reply.";
  return errors;
}
