import type { MetadataRoute } from "next";
import { allUrls } from "@/lib/content";
import { LIB_BASE, TOPICS, visibleGuides } from "@/lib/health-library";
import { PG_BASE, visiblePatientGuides } from "@/lib/patient-guides";

const BASE = "https://www.thementalhealth.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = allUrls().map((u) => `${BASE}${u}`);
  const lib = [LIB_BASE];
  for (const g of visibleGuides()) lib.push(`${LIB_BASE}${g.slug}/`);
  for (const t of TOPICS) lib.push(`${LIB_BASE}topic/${t.slug}/`);
  lib.push(PG_BASE);
  for (const g of visiblePatientGuides()) lib.push(`${PG_BASE}${g.slug}/`);
  return [...new Set([...urls, ...lib.map((u) => `${BASE}${u}`)])].map(
    (url) => ({ url }),
  );
}
