/*
 * Book and pay: fees, slot timings and Razorpay Payment Page links.
 *
 * This is the ONE place to change when the Razorpay pages are created.
 * The links live in LINKS below. A Vercel NEXT_PUBLIC_RZP_* variable, if
 * set, overrides the matching link (not needed for normal use).
 *
 * Every Payment Page must have a FIXED amount in Razorpay, so a patient can
 * never pay a different figure. The site only links to Razorpay; no payment
 * data touches this code.
 *
 * Never publish bank account, IFSC or GPay details on the site.
 */

export type PlanKey = "reserve" | "online-individual" | "online-couple";
export type Mode = "online" | "in-clinic";

export interface Plan {
  key: PlanKey;
  mode: Mode;
  title: string;
  /** Amount charged on the Payment Page, in rupees. */
  pay: number;
  /** Full session fee, in rupees. */
  fee: number;
  duration: string;
  note: string;
  cta: string;
  url: string;
}

/* Razorpay Payment Page links, Live Mode (public, safe to commit). */
const LINKS: Record<PlanKey, string> = {
  "online-individual": "https://rzp.io/rzp/tmh-online", // ₹3,250, 45 min
  "online-couple": "https://rzp.io/rzp/tmh-couple", // ₹4,250, 75 min
  reserve: "https://rzp.io/rzp/tmh-reserve", // ₹500 in-clinic slot
};

/* Optional override per environment. NEXT_PUBLIC_ values are inlined at
 * build time, so each must be read by its full literal name. */
const URLS: Record<PlanKey, string> = {
  reserve: process.env.NEXT_PUBLIC_RZP_RESERVE_URL || LINKS.reserve,
  "online-individual":
    process.env.NEXT_PUBLIC_RZP_ONLINE_INDIVIDUAL_URL ||
    LINKS["online-individual"],
  "online-couple":
    process.env.NEXT_PUBLIC_RZP_ONLINE_COUPLE_URL || LINKS["online-couple"],
};

/** True once a real Razorpay link is in place for this plan. */
export function isLive(url: string): boolean {
  return /^https:\/\/(pages\.razorpay\.com|rzp\.io)\//.test(url);
}

export const FEES = {
  individual: { fee: 3250, duration: "45 minutes" },
  couple: { fee: 4250, duration: "75 minutes" },
  reserve: 500,
} as const;

export const SLOTS: Record<Mode, { days: string; time: string; confirm?: string }> = {
  online: {
    days: "Monday to Saturday",
    time: "10:30 AM to 1:30 PM IST",
  },
  "in-clinic": {
    days: "Tuesday, Thursday, Friday and Saturday",
    time: "3:30 PM to 7:30 PM",
  },
};

/* In-clinic days and times at each clinic. Borivali West is the main
 * practice; Andheri West is the second clinic. The ₹500 reserve page is the
 * same for both, so the patient names the clinic with their preferred time. */
export const CLINICS: { name: string; days: string; time: string }[] = [
  {
    name: "Borivali West (main clinic)",
    days: "Tuesday, Thursday, Friday and Saturday",
    time: "3:30 PM to 7:30 PM",
  },
  {
    name: "Andheri West",
    days: "Monday, Wednesday and Friday",
    time: "10:00 AM to 2:00 PM",
  },
];

export const PLANS: Plan[] = [
  {
    key: "online-individual",
    mode: "online",
    title: "Individual session",
    pay: FEES.individual.fee,
    fee: FEES.individual.fee,
    duration: FEES.individual.duration,
    note: "The full fee is paid in advance to confirm your online session.",
    cta: "Pay and book",
    url: URLS["online-individual"],
  },
  {
    key: "online-couple",
    mode: "online",
    title: "Couple or joint session",
    pay: FEES.couple.fee,
    fee: FEES.couple.fee,
    duration: FEES.couple.duration,
    note: "The full fee is paid in advance to confirm your online session.",
    cta: "Pay and book",
    url: URLS["online-couple"],
  },
  {
    key: "reserve",
    mode: "in-clinic",
    title: "Individual session",
    pay: FEES.reserve,
    fee: FEES.individual.fee,
    duration: FEES.individual.duration,
    note: "The ₹500 holds your slot and counts toward your session fee.",
    cta: "Pay ₹500 and reserve",
    url: URLS.reserve,
  },
  {
    key: "reserve",
    mode: "in-clinic",
    title: "Couple or joint session",
    pay: FEES.reserve,
    fee: FEES.couple.fee,
    duration: FEES.couple.duration,
    note: "The ₹500 holds your slot and counts toward your session fee.",
    cta: "Pay ₹500 and reserve",
    url: URLS.reserve,
  },
];

export function rupees(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}
