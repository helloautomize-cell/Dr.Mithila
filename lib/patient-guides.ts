import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import {
  guideFrontmatter,
  parseBody,
  type Guide,
} from "@/lib/health-library";

/*
 * Patient guides: Dr. Desai's pillar guides and their shorter support
 * articles. Same body format and page template as the Health library,
 * served from their own section at /patient-guides/.
 */

export const PG_BASE = "/patient-guides/";

const pgFrontmatter = guideFrontmatter.extend({
  sources: z
    .array(
      z.object({
        title: z.string(),
        publisher: z.string(),
        year: z.string(),
        url: z.string().optional(),
      }),
    )
    .default([]),
  kind: z.enum(["pillar", "support"]),
  pillar: z.string(),
  order: z.number(),
});

export type PatientGuide = Guide & {
  kind: "pillar" | "support";
  pillar: string;
  order: number;
};

const DIR = path.join(process.cwd(), "resources/content/patient-guides");

/* Publication schedule: spread across 1-24 Nov 2026 in reading order
   (pillar, then its five supports). Overrides the dates in each file's
   frontmatter. */
const PUBLISH_DATES: Record<string, string> = {
  "anxiety-and-panic-attacks": "2026-11-01",
  "anxiety-vs-stress-difference": "2026-11-02",
  "what-does-anxiety-attack-feel-like": "2026-11-03",
  "panic-attack-vs-anxiety-attack": "2026-11-03",
  "social-anxiety-signs-causes-therapy": "2026-11-04",
  "health-anxiety-googling-symptoms-reassurance": "2026-11-05",
  "depression-and-low-mood-guide": "2026-11-06",
  "depression-vs-sadness-when-low-mood-needs-help": "2026-11-07",
  "high-functioning-depression-signs": "2026-11-07",
  "depression-effects-sleep-energy-concentration": "2026-11-08",
  "when-to-see-psychologist-for-depression": "2026-11-09",
  "suicidal-thoughts-depression-when-to-seek-help": "2026-11-10",
  "ocd-intrusive-thoughts-symptoms-treatment": "2026-11-11",
  "intrusive-thoughts-vs-ocd": "2026-11-11",
  "ocd-compulsions-checking-reassurance-rituals": "2026-11-12",
  "ocd-vs-overthinking": "2026-11-13",
  "can-ocd-be-treated-without-medication": "2026-11-14",
  "ocd-in-children-teenagers-signs": "2026-11-14",
  "overthinking-rumination-mental-loops": "2026-11-15",
  "why-do-i-overthink-everything": "2026-11-16",
  "stop-replaying-conversations-in-your-head": "2026-11-17",
  "overthinking-at-night-before-sleep": "2026-11-18",
  "overthinking-vs-anxiety-difference": "2026-11-18",
  "decision-paralysis-overthinking": "2026-11-19",
  "relationship-marriage-counselling": "2026-11-20",
  "when-should-couples-go-to-marriage-counselling": "2026-11-21",
  "communication-problems-repeating-arguments": "2026-11-22",
  "healthy-boundaries-in-relationships": "2026-11-22",
  "rebuild-trust-after-conflict-betrayal": "2026-11-23",
  "couples-therapy-vs-individual-therapy": "2026-11-24",
};

let cache: PatientGuide[] | null = null;

export function loadPatientGuides(): PatientGuide[] {
  if (cache) return cache;
  const files = readdirSync(DIR).filter(
    (f) => f.endsWith(".md") || f.endsWith(".mdx"),
  );
  const guides = files
    .map((file) => {
      const { data, content } = matter(
        readFileSync(path.join(DIR, file), "utf8"),
      );
      const fm = pgFrontmatter.parse(data);
      const date = PUBLISH_DATES[fm.slug];
      if (date) {
        fm.datePublished = date;
        fm.dateModified = date;
        fm.lastReviewed = date;
      }
      if (fm.slug !== file.replace(/\.(mdx|md)$/, ""))
        throw new Error(
          `patient-guides/${file}: slug "${fm.slug}" does not match file name`,
        );
      const { segments, toc, bodyText } = parseBody(content);
      const words = bodyText.trim().split(/\s+/).filter(Boolean).length;
      const guide: PatientGuide = {
        ...fm,
        segments,
        toc,
        readingTime: Math.max(1, Math.ceil(words / 200)),
        bodyText,
      };
      return guide;
    })
    .sort((a, b) => a.order - b.order);
  cache = guides;
  return guides;
}

export function visiblePatientGuides(): PatientGuide[] {
  const all = loadPatientGuides();
  if (process.env.NODE_ENV !== "production") return all;
  return all.filter((g) => g.status === "published");
}

export function getPatientGuide(slug: string): PatientGuide | undefined {
  return visiblePatientGuides().find((g) => g.slug === slug);
}

export function pillarGuides(): PatientGuide[] {
  return visiblePatientGuides().filter((g) => g.kind === "pillar");
}

export function supportGuides(pillar: string): PatientGuide[] {
  return visiblePatientGuides().filter(
    (g) => g.kind === "support" && g.pillar === pillar,
  );
}

/* Related cards: relatedGuides first, then others in the same pillar. */
export function relatedPatientGuides(
  guide: PatientGuide,
  max = 3,
): PatientGuide[] {
  const all = visiblePatientGuides().filter((g) => g.slug !== guide.slug);
  const picked: PatientGuide[] = [];
  for (const slug of guide.relatedGuides) {
    const g = all.find((x) => x.slug === slug);
    if (g) picked.push(g);
  }
  const rest = all.filter(
    (g) => g.pillar === guide.pillar && !picked.includes(g),
  );
  return [...picked, ...rest].slice(0, max);
}

/* Previous / next in reading order (pillar, then its supports). */
export function patientPrevNext(guide: PatientGuide): {
  prev?: PatientGuide;
  next?: PatientGuide;
} {
  const all = visiblePatientGuides();
  const i = all.findIndex((g) => g.slug === guide.slug);
  return { prev: all[i - 1], next: all[i + 1] };
}
