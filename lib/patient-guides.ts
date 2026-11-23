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
