"use server";

import { redirect } from "next/navigation";
import { bookingValuesFrom, isSpam, validateBooking } from "@/lib/booking";
import { bookingWhatsappUrl } from "@/lib/whatsapp";

export type BookingState = {
  status: "idle" | "error";
  errors: Record<string, string>;
  values: Record<string, string>;
};

/* No-JS fallback: with JavaScript enabled the form's onSubmit handler opens
 * WhatsApp directly and this action never runs. Without JS the form posts
 * here, gets validated with the same rules, and a valid request redirects
 * to the same prefilled wa.me link. Nothing is emailed or stored. */
export async function bookSession(
  _prev: BookingState,
  fd: FormData,
): Promise<BookingState> {
  // Spam traps silently "succeed" so bots learn nothing.
  if (isSpam(fd)) redirect("/thank-you/");

  const v = bookingValuesFrom(fd);
  const errors = validateBooking(v);
  if (Object.keys(errors).length)
    return { status: "error", errors, values: v };

  redirect(bookingWhatsappUrl(v));
}
