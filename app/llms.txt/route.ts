import { loadContent } from "@/lib/content";
import { LIB_BASE, TOPICS, visibleGuides } from "@/lib/health-library";

const BASE = "https://www.thementalhealth.in";

const SERVICES = [
  "/individual-therapy/",
  "/child-and-teen-therapy/",
  "/couples-counselling/",
  "/family-counselling/",
  "/online-therapy/",
  "/online-therapy/indians-abroad/",
  "/psychological-assessment/",
  "/psychological-assessment/adhd-learning-neurodiversity/",
  "/career-guidance/",
  "/workplace-wellbeing/",
  "/schools-and-colleges/",
];

const CONCERNS = [
  "/anxiety/",
  "/depression/",
  "/ocd/",
  "/stress-and-burnout/",
  "/trauma/",
  "/self-esteem-and-body-image/",
  "/grief-and-loss/",
  "/addiction-and-habits/",
  "/self-harm-and-suicidal-thoughts/",
  "/sleep-problems/",
  "/lgbtqia-affirmative-counselling/",
];

const PRACTICE = [
  "/about/",
  "/dr-mithila-desai/",
  "/our-team/",
  "/services/",
  "/plan-your-visit/",
  "/contact/",
  "/faqs/",
  "/get-help-now/",
];

const LEGAL = [
  "/privacy-policy/",
  "/terms-of-use/",
  "/disclaimer/",
  "/editorial-policy/",
  "/client-rights/",
  "/appointments-cancellation-refund/",
  "/accessibility/",
];

function trim(s: string, n: number): string {
  return s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s;
}

export function GET() {
  const pages = loadContent();
  const link = (u: string) => {
    const p = pages.get(u);
    const label = (p?.title || u).split("|")[0].trim();
    const desc = p?.description ? `: ${trim(p.description, 140)}` : "";
    return `- [${label}](${BASE}${u})${desc}`;
  };

  const guides = visibleGuides().map(
    (g) => `- [${g.title}](${BASE}${LIB_BASE}${g.slug}/)`,
  );
  const topics = TOPICS.map(
    (t) => `- [${t.label} guides](${BASE}${LIB_BASE}topic/${t.slug}/)`,
  );

  const md = `# The Mental Health

> Talking therapy and psychological assessment with Dr. Mithila Desai, PhD,
> clinical psychologist in Borivali West and Andheri West, Mumbai. In person and online,
> including online sessions for Indians living abroad.

The Mental Health is a psychology practice led by Dr. Mithila Desai, a
clinical psychologist practising since 1989. Sessions are by appointment,
in person in Borivali West or Andheri West, or by video. In an emergency call 112, or
Tele-MANAS 14416 (free, 24 hours); this site is not a crisis service.

## Key facts

- Practice: The Mental Health (earlier known as Power of Mind), ${"Borivali West, Mumbai"}
- Psychologist: Dr. Mithila Desai, PhD, clinical psychologist, in practice since 1989; ELLE India Mental Health Expert of the Year, 2026
- Address: 17, Shraddha SBI Staff Gulmohar CHS, Gulmohar Road, Shimpoli, Borivali West, Mumbai 400092 (inside Dr. Navalkar's Orthocare & Multi-speciality Clinic building, room C-2, opposite Banana Leaf Restaurant)
- Second clinic, Andheri West: B-107, Twin Towers, 2nd Cross Road, behind Rajput Dairy, Swami Samarth Nagar, Lokhandwala Complex, Andheri West, Mumbai 400053 (inside Vitatsu Dental & Multispeciality Clinic). Hours: Mon, Wed and Fri, 10am to 2pm, in person by appointment
- Phone and WhatsApp: +91 91677 66941. Email: thementalhealth.in@gmail.com
- Hours: daily 9:30am to 2:30pm, including Sundays; also 3:30pm to 7:30pm on Tue, Thu, Fri and Sat (in person)
- Sessions: in person in Borivali West or Andheri West, or online by video (including for Indians living abroad)
- Languages: English and Hindi
- Patients come from: Borivali, Kandivali, Dahisar, Malad, Goregaon, Mira Road, Andheri, Lokhandwala and the rest of Mumbai, and online from across India and abroad
- Fees: shared at the time of booking

## Psychologist or psychiatrist?

A clinical psychologist like Dr. Desai helps through talking therapy and psychological assessment and does not prescribe medicine. A psychiatrist is a medical doctor who can prescribe. When medicine may help, Dr. Desai suggests a psychiatrist and, with consent, works alongside them.

## Words people use (English, Hindi, Marathi)

- Anxiety: ghabrahat, tension, chinta
- Depression: udaasi, mann nahi lagna
- Counselling: therapy, baat karke ilaaj
- Stress at work: kaam ka tension

## Services

${SERVICES.map(link).join("\n")}

## Concerns we help with

${CONCERNS.map(link).join("\n")}

## The practice

${PRACTICE.map(link).join("\n")}

## Health Library

- [Health Library index](${BASE}${LIB_BASE}) — plain-language guides written
  by Dr. Desai
${topics.join("\n")}
${guides.join("\n")}

## Policies

${LEGAL.map(link).join("\n")}

## Profiles

- Google Business Profile: https://maps.app.goo.gl/Eem6wa6ysR3Swfs27
- Instagram: https://www.instagram.com/dr.mithiladesai/

Website powered by Automize Media Labs (https://www.automizemedialabs.com/)
`;

  return new Response(md, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
