import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GuidePage } from "@/components/guide-page";
import { schemaScript } from "@/components/page-templates";
import { topic } from "@/lib/health-library";
import {
  PG_BASE,
  visiblePatientGuides,
  getPatientGuide,
  relatedPatientGuides,
  patientPrevNext,
} from "@/lib/patient-guides";

export const instant = false;

const BASE = "https://www.thementalhealth.in";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return visiblePatientGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getPatientGuide(slug);
  if (!g) return {};
  return {
    title: `${g.title} | The Mental Health`,
    description: g.description,
    alternates: { canonical: `${BASE}${PG_BASE}${g.slug}/` },
    openGraph: {
      title: g.title,
      description: g.description,
      url: `${BASE}${PG_BASE}${g.slug}/`,
      type: "article",
      images:
        g.cover.kind === "photo" && g.cover.src.startsWith("/")
          ? [{ url: `${BASE}${g.cover.src}`, width: 1280, height: 720, alt: g.cover.alt }]
          : undefined,
    },
    robots:
      g.status === "published"
        ? undefined
        : { index: false, follow: false },
  };
}

export default async function PatientGuideRoute({ params }: Props) {
  const { slug } = await params;
  const g = getPatientGuide(slug);
  if (!g) notFound();

  const t = topic(g.topic);
  const pillar =
    g.kind === "support" ? getPatientGuide(g.pillar) : undefined;
  const crumb = pillar
    ? { href: `${PG_BASE}${pillar.slug}/`, label: pillar.title }
    : { href: `${PG_BASE}#${g.slug}`, label: t.label };
  const { prev, next } = patientPrevNext(g);
  const url = `${BASE}${PG_BASE}${g.slug}/`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: g.title,
        description: g.description,
        url,
        image:
          g.cover.kind === "photo" && g.cover.src.startsWith("/")
            ? `${BASE}${g.cover.src}`
            : undefined,
        author: { "@id": `${BASE}/#dr-mithila-desai` },
        reviewedBy: { "@id": `${BASE}/#dr-mithila-desai` },
        datePublished: g.datePublished,
        dateModified: g.dateModified,
        lastReviewed: g.lastReviewed,
        isPartOf: { "@id": `${BASE}${PG_BASE}#collection` },
        publisher: { "@id": `${BASE}/#practice` },
        about: t.label,
      },
      ...(g.faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: g.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Patient guides",
            item: `${BASE}${PG_BASE}`,
          },
          ...(pillar
            ? [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: pillar.title,
                  item: `${BASE}${PG_BASE}${pillar.slug}/`,
                },
              ]
            : []),
          {
            "@type": "ListItem",
            position: pillar ? 4 : 3,
            name: g.title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <GuidePage
        guide={g}
        section={{
          base: PG_BASE,
          label: "Patient guides",
          crumb,
          related: relatedPatientGuides(g),
          prev,
          next,
        }}
      />
      {schemaScript(graph)}
    </>
  );
}
