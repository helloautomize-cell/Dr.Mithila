"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { site, crisis } from "@/lib/site-config";
import { Icon } from "@/lib/icons";
import { track } from "@/lib/analytics";
import {
  bookingValuesFrom,
  isSpam,
  validateBooking,
} from "@/lib/booking";
import { bookingWhatsappUrl } from "@/lib/whatsapp";
import { bookSession, type BookingState } from "@/lib/actions/booking";

const WHO = [
  "Myself",
  "My child under 12",
  "My teenager 12 to 17",
  "My partner and me",
  "My family",
  "An older family member",
];

const MEET = [
  "In person in Borivali",
  "In person in Andheri West",
  "Online",
  "No preference",
];

const HELP = [
  "Individual therapy",
  "Child and teen therapy",
  "Couples counselling",
  "Family counselling",
  "Online therapy",
  "Psychological assessment",
  "Career guidance",
  "Workplace wellbeing",
  "Schools and colleges",
  "Something else / not sure yet",
];

const INITIAL: BookingState = { status: "idle", errors: {}, values: {} };
const NO_ERRORS: Record<string, string> = {};
const CHILD_OR_TEEN = new Set([WHO[1], WHO[2]]);

export function BookingForm() {
  const [state, action, pending] = useActionState(bookSession, INITIAL);
  const v = state.values;

  /* Client-side errors: with JS on, onSubmit validates and the Server
   * Action never runs, so errors live here; state.errors only arrives via
   * the no-JS post-back. Either way the same error UI is used. */
  const [clientErr, setClientErr] = useState<Record<string, string> | null>(
    null,
  );
  const [sent, setSent] = useState(false);
  // A ready-in-WhatsApp state clears any errors left over from an earlier
  // no-JS post-back or client attempt.
  const err = sent ? NO_ERRORS : (clientErr ?? state.errors);
  const status = sent
    ? "idle"
    : clientErr
      ? "error"
      : state.status;

  /* Sent state keeps the form filled; the panel replaces the button row. */
  const [waUrl, setWaUrl] = useState(`https://wa.me/${site.whatsapp}`);

  const [who, setWho] = useState(v.who || "Myself");
  const [age, setAge] = useState(v.age || "");
  const under18 = CHILD_OR_TEEN.has(who) || (age !== "" && Number(age) < 18);

  const startedRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (startedRef.current)
      startedRef.current.value = String(Date.now());
  }, []);

  const errRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === "error") errRef.current?.focus();
  }, [status, err]);

  const sentRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  /* Open the prefilled link inside the submit handler so the user gesture
   * survives popup blockers: phones go to the app in place, desktops open
   * WhatsApp Web or the desktop app in a new tab. */
  function openWhatsApp(url: string) {
    if (window.matchMedia("(pointer: coarse)").matches) {
      window.location.href = url;
      return;
    }
    // "noopener" in the feature string makes open() return null, which would
    // look like a blocked popup — so the link is severed by hand instead.
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    else window.location.href = url;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    // Spam traps (honeypot, under-3s fill) get a quiet fake success.
    if (isSpam(fd)) {
      setWaUrl(`https://wa.me/${site.whatsapp}`);
      setSent(true);
      return;
    }
    const values = bookingValuesFrom(fd);
    const errors = validateBooking(values);
    if (Object.keys(errors).length) {
      setClientErr(errors);
      return;
    }
    setClientErr(null);
    const url = bookingWhatsappUrl(values);
    setWaUrl(url);
    track("whatsapp_click", { placement: "booking_form" });
    track("generate_lead", { form_type: "booking_whatsapp" });
    openWhatsApp(url);
    setSent(true);
  }

  const msg = (id: string) =>
    err[id] ? (
      <small className="fmsg" id={`bf-${id}-err`}>
        {err[id]}
      </small>
    ) : null;
  const inv = (id: string) => (err[id] ? { "aria-invalid": true } : {});

  return (
    <form
      id="book"
      action={action}
      onSubmit={onSubmit}
      data-u18={under18 || undefined}
      noValidate
    >
      <h3>Book a session</h3>
      <p className="muted" style={{ margin: 0 }}>
        Fill this in and we reply during working hours. Prefer not to type?{" "}
        Call <a href={`tel:${site.phoneTel}`}>+91 {site.phoneDisplay}</a> or{" "}
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noopener"
        >
          WhatsApp us
        </a>
        .
      </p>

      {status === "error" ? (
        <div className="ferr" role="alert" tabIndex={-1} ref={errRef}>
          <b>Please check the form</b>
          <ul>
            {Object.entries(err).map(([k, m]) => (
              <li key={k}>{m}</li>
            ))}
          </ul>
          <p className="falt">
            Or skip the form: call{" "}
            <a href={`tel:${site.phoneTel}`}>+91 {site.phoneDisplay}</a> or{" "}
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener"
            >
              WhatsApp us
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="started" ref={startedRef} />

      <label htmlFor="bf-name">Your name</label>
      <input
        id="bf-name"
        name="name"
        autoComplete="name"
        required
        defaultValue={v.name}
        aria-describedby={err.name ? "bf-name-err" : undefined}
        {...inv("name")}
      />
      {msg("name")}

      <label htmlFor="bf-mobile">Mobile number</label>
      <input
        id="bf-mobile"
        name="mobile"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        required
        defaultValue={v.mobile}
        aria-describedby={err.mobile ? "bf-mobile-err" : undefined}
        {...inv("mobile")}
      />
      {msg("mobile")}

      <label htmlFor="bf-email">Email (optional)</label>
      <input
        id="bf-email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={v.email}
        aria-describedby={err.email ? "bf-email-err" : undefined}
        {...inv("email")}
      />
      {msg("email")}

      <span className="flab" id="bf-who-lab">
        Who is the session for?
      </span>
      <div className="ch" role="radiogroup" aria-labelledby="bf-who-lab">
        {WHO.map((w) => (
          <label key={w}>
            <input
              type="radio"
              name="who"
              value={w}
              checked={who === w}
              onChange={() => setWho(w)}
            />
            <span>{w}</span>
          </label>
        ))}
      </div>

      <label htmlFor="bf-age">Age of the person the session is for (years)</label>
      <input
        id="bf-age"
        name="age"
        inputMode="numeric"
        pattern="[0-9]{1,3}"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        aria-describedby={err.age ? "bf-age-err" : undefined}
        {...inv("age")}
      />
      {msg("age")}

      <div className="guardian">
        <p className="muted" style={{ margin: "18px 0 4px" }}>
          For anyone under 18, a parent or guardian books the session.
        </p>
        <label htmlFor="bf-guardian">Parent or guardian name</label>
        <input
          id="bf-guardian"
          name="guardian"
          autoComplete="off"
          defaultValue={v.guardian}
          required={under18}
          aria-describedby={
            err.guardian ? "bf-guardian-err" : undefined
          }
          {...inv("guardian")}
        />
        {msg("guardian")}
        <label className="chk">
          <input
            type="checkbox"
            name="guardian-consent"
            defaultChecked={false}
            {...inv("guardian-consent")}
          />
          <span>
            I am the parent or legal guardian of this young person and I agree
            to The Mental Health using these details to arrange their
            appointment.
          </span>
        </label>
        {msg("guardian-consent")}
      </div>

      <label htmlFor="bf-help">What would you like help with? (optional)</label>
      <select id="bf-help" name="help" defaultValue={v.help ?? ""}>
        <option value="">Choose one</option>
        {HELP.map((h) => (
          <option key={h}>{h}</option>
        ))}
      </select>

      <span className="flab">How would you like to meet?</span>
      <div className="ch" role="radiogroup" aria-label="How would you like to meet">
        {MEET.map((m, i) => (
          <label key={m}>
            <input
              type="radio"
              name="meet"
              value={m}
              defaultChecked={v.meet ? v.meet === m : i === 0}
            />
            <span>{m}</span>
          </label>
        ))}
      </div>

      <label htmlFor="bf-when">Preferred days or times (optional)</label>
      <input
        id="bf-when"
        name="when"
        placeholder="For example, weekday evenings"
        defaultValue={v.when}
      />

      <label htmlFor="bf-city">City or country (optional)</label>
      <input
        id="bf-city"
        name="city"
        autoComplete="address-level2"
        defaultValue={v.city}
      />

      <label className="chk">
        <input
          type="checkbox"
          name="consent"
          required
          {...inv("consent")}
        />
        <span>
          I agree that The Mental Health may use these details to contact me
          about my appointment, as explained in the{" "}
          <Link href="/privacy-policy/">Privacy Policy</Link>.
        </span>
      </label>
      {msg("consent")}

      {sent ? (
        <div className="fsent" role="status" aria-live="polite">
          <h4 tabIndex={-1} ref={sentRef}>
            Your message is ready in WhatsApp
          </h4>
          <p>
            Press Send in WhatsApp to request your appointment.{" "}
            {site.doctorShort}&rsquo;s team will confirm your time by WhatsApp
            or phone.
          </p>
          <p className="fgo">
            <a href={waUrl} target="_blank" rel="noopener noreferrer">
              Open WhatsApp again
            </a>
            <button type="button" onClick={() => setSent(false)}>
              Edit details
            </button>
          </p>
          <p className="falt">
            No WhatsApp? Call{" "}
            <a href={`tel:${site.phoneTel}`}>+91 {site.phoneDisplay}</a>
          </p>
        </div>
      ) : (
        <>
          <button className="btn" type="submit" disabled={pending}>
            <span className="i">
              <Icon name="WA" />
            </span>
            <span className="t">
              {pending ? "Sending…" : "Send on WhatsApp"}
            </span>
          </button>
          <p className="note" style={{ marginTop: 18 }}>
            WhatsApp opens with your details written for you. Press Send in
            WhatsApp to finish.
          </p>
        </>
      )}

      <p className="note" style={{ marginTop: 18 }}>
        Please do not share details of your concerns here. You can talk about
        them with Dr. Desai in your session. If you are in danger, call 112 or
        Tele-MANAS {crisis.telemanas}.
      </p>
    </form>
  );
}
