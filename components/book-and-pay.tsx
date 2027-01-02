"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/lib/icons";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site-config";
import {
  CLINICS,
  FEES,
  PLANS,
  SLOTS,
  isLive,
  rupees,
  type Mode,
  type Plan,
} from "@/lib/payments";

const MODES: {
  key: Mode;
  label: string;
  hint: string;
  icon: "VIDEO" | "DOOR";
}[] = [
  { key: "online", label: "Online", hint: "pay in full", icon: "VIDEO" },
  {
    key: "in-clinic",
    label: "In clinic, Borivali or Andheri",
    hint: `reserve for ${rupees(FEES.reserve)}`,
    icon: "DOOR",
  },
];

const DEV = process.env.NODE_ENV !== "production";

function waLink(mode: Mode, plan?: Plan): string {
  const where = mode === "online" ? "an online" : "an in-clinic";
  const what = plan ? ` ${plan.title.toLowerCase()}` : " session";
  const text = `Hello ${site.doctorShort}, I'd like to book ${where}${what}. My name is `;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

function PlanCard({ plan }: { plan: Plan }) {
  const live = isLive(plan.url);
  /* Until the Razorpay page exists, the button opens WhatsApp instead, so
   * the site never shows a dead link. */
  const href = live ? plan.url : waLink(plan.mode, plan);
  return (
    <article className="pay-card">
      <div className="pay-top">
        <h3>{plan.title}</h3>
        <span className="pay-dur">
          <Icon name="CLOCK" /> {plan.duration}
        </span>
      </div>
      <p className="pay-fee">
        {rupees(plan.fee)}
        <small> per session</small>
      </p>
      {plan.pay < plan.fee ? (
        <p className="pay-now">
          Pay <b>{rupees(plan.pay)}</b> today
          <small>
            {" "}
            to reserve, balance {rupees(plan.fee - plan.pay)} at the clinic
          </small>
        </p>
      ) : null}
      <p className="muted pay-note">{plan.note}</p>
      <a
        className="btn pay-btn"
        href={href}
        target="_blank"
        rel="noopener"
        onClick={() => {
          /* wa.me clicks are already counted site-wide in analytics.tsx */
          if (live)
            track("begin_checkout", {
              plan: plan.key,
              mode: plan.mode,
              value: plan.pay,
              currency: "INR",
            });
        }}
      >
        <span className="i">
          <Icon name={live ? "LOCK" : "WA"} />
        </span>
        <span className="t">
          {live
            ? plan.cta
            : plan.pay < plan.fee
              ? "Reserve on WhatsApp"
              : "Book on WhatsApp"}
        </span>
      </a>
      {DEV && !live ? (
        <p style={{ marginTop: 10 }}>
          <span className="cf">
            CONFIRM Razorpay link for &quot;{plan.key}&quot; not set yet
          </span>
        </p>
      ) : null}
    </article>
  );
}

export function BookAndPay() {
  const [mode, setMode] = useState<Mode>("online");
  const slot = SLOTS[mode];
  const plans = PLANS.filter((p) => p.mode === mode);

  return (
    <section className="pay" id="pay" aria-labelledby="pay-h">
      <span className="eyebrow">Book and pay</span>
      <h2 id="pay-h">Choose how you would like to meet</h2>

      <div className="tabs" role="tablist" aria-label="Session type">
        {MODES.map((m) => (
          <button
            key={m.key}
            type="button"
            role="tab"
            id={`pay-tab-${m.key}`}
            aria-selected={mode === m.key}
            aria-controls="pay-panel"
            onClick={() => setMode(m.key)}
          >
            <Icon name={m.icon} /> {m.label}
            <small className="pay-hint">{m.hint}</small>
          </button>
        ))}
      </div>

      <div id="pay-panel" role="tabpanel" aria-labelledby={`pay-tab-${mode}`}>
        {mode === "in-clinic" ? (
          CLINICS.map((c) => (
            <p className="pay-slot pay-slot-clinic" key={c.name}>
              <Icon name="CAL" />
              <span>
                <b>{c.name}:</b> {c.days}, {c.time}
              </span>
            </p>
          ))
        ) : (
          <p className="pay-slot">
            <Icon name="CAL" />
            <span>
              <b>{slot.days}</b>, {slot.time}
              {DEV && slot.confirm ? (
                <>
                  {" "}
                  <span className="cf">CONFIRM {slot.confirm}</span>
                </>
              ) : null}
            </span>
          </p>
        )}

        <div className="pay-grid">
          {plans.map((p) => (
            <PlanCard key={p.title + p.mode} plan={p} />
          ))}
        </div>

        <ol className="pay-steps">
          <li>
            <b>Pay securely on Razorpay.</b> UPI, cards and net banking. The
            amount is fixed, and you add your preferred day and time
            {mode === "in-clinic" ? ", plus the clinic you'd like to visit." : "."}
          </li>
          <li>
            <b>We confirm on WhatsApp.</b> The team confirms your slot the same
            day or the next working day
            {mode === "online" ? " and shares your video link." : "."}
          </li>
          <li>
            <b>Your receipt comes by email</b> straight from Razorpay.
          </li>
        </ol>

        <p className="pay-alt">
          <Icon name="WA" />
          <span>
            Have a question first?{" "}
            <a href={waLink(mode)} target="_blank" rel="noopener">
              WhatsApp us on {site.phoneDisplay}
            </a>
            , or send a request with the form below and we will call you.
          </span>
        </p>
        <p className="note">
          Read how{" "}
          <Link href="/appointments-cancellation-refund/">
            rescheduling, cancellation and refunds
          </Link>{" "}
          work.
        </p>
      </div>
    </section>
  );
}
