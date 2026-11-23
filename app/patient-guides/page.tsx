import Link from "next/link";
import type { Metadata } from "next";
import { Eyebrow } from "@/components/eyebrow";
import { EndBand } from "@/components/health-library";
import { GuideCard, PublicPhoto } from "@/components/guide-card";
import { CharReveal } from "@/components/char-reveal";
import { Icon, type IconName } from "@/lib/icons";
import { topic } from "@/lib/health-library";
import {
  PG_BASE,
  visiblePatientGuides,
  pillarGuides,
  supportGuides,
} from "@/lib/patient-guides";
import { schemaScript } from "@/components/page-templates";

export const instant = false;

const BASE = "https://www.thementalhealth.in";

export const metadata: Metadata = {
  title: "Patient guides | The Mental Health",
  description:
    "In-depth patient guides on anxiety, depression, OCD, overthinking and relationships, written and clinically reviewed by clinical psychologist Dr. Mithila Desai.",
  alternates: { canonical: `${BASE}${PG_BASE}` },
};

export default function PatientGuidesPage() {
  const guides = visiblePatientGuides();
  const pillars = pillarGuides();
  const featured = pillars[0];

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${BASE}${PG_BASE}#collection`,
        name: "Patient guides",
        description:
          "In-depth patient guides written and clinically reviewed by Dr. Mithila Desai.",
        isPartOf: { "@id": `${BASE}/#practice` },
      },
      {
        "@type": "ItemList",
        itemListElement: guides.map((g, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${BASE}${PG_BASE}${g.slug}/`,
        })),
      },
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
        ],
      },
    ],
  };

  return (
    <>
      <section className="lhero g">
        <i className="tree" aria-hidden="true" />
        <div className="wrap">
          <div>
            <p className="crumb">
              <Link href="/">Home</Link> / Patient guides
            </p>
            <span className="xtag">
              <span>
                <Icon name="BOOK" />
              </span>
              Patient guides · {guides.length} guides
            </span>
            <h1>
              Patient <em>guides</em>.
            </h1>
            <p className="lead">
              Complete guides to common concerns, each with shorter articles
              that answer one question at a time. Written and clinically
              reviewed by clinical psychologist Dr. Mithila Desai. For advice
              about your own situation, book a session.
            </p>
          </div>
          {featured ? (
            <div className="lph">
              <Link className="lfeat" href={`${PG_BASE}${featured.slug}/`}>
                {featured.cover.kind === "photo" ? (
                  <PublicPhoto
                    src={featured.cover.src}
                    alt={featured.cover.alt}
                    priority
                  />
                ) : null}
                <span className="rib">Start here</span>
                <div className="in">
                  <span className="k">
                    <Icon name={topic(featured.topic).icon as IconName} />
                    {topic(featured.topic).label}
                  </span>
                  <h2>{featured.title}</h2>
                  <p>{featured.dek}</p>
                  <div className="mt">
                    <span>
                      <Icon name="PEN" /> Dr. Mithila Desai
                    </span>
                    <span>
                      <Icon name="CLOCK" /> {featured.readingTime} min read
                    </span>
                    <span>
                      <Icon name="SHIELD" /> Reviewed
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      {pillars.map((p, i) => {
        const supports = supportGuides(p.slug);
        return (
          <section
            key={p.slug}
            id={p.slug}
            className="sec g"
            style={{
              scrollMarginTop: 60,
              ...(i ? { paddingTop: 0 } : null),
            }}
          >
            <div className="wrap">
              <div className="xh">
                <div>
                  <Eyebrow>
                    {String(i + 1).padStart(2, "0")} · {topic(p.topic).label}
                  </Eyebrow>
                  <h2 className="h2">
                    <CharReveal>{p.title}</CharReveal>
                  </h2>
                </div>
                <p className="lead">
                  {p.dek}{" "}
                  <Link className="link" href={`${PG_BASE}${p.slug}/`}>
                    Read the full guide <Icon name="ARR" />
                  </Link>
                </p>
              </div>
              <div className="lgrid">
                {[p, ...supports].map((g) => (
                  <GuideCard key={g.slug} guide={g} base={PG_BASE} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <EndBand
        quote={
          <>
            Some questions need a <em>conversation</em>.
          </>
        }
        line="Call 112 or Tele-MANAS 14416 (free, 24 hours)."
        image="clinic/clinic-nook"
        alt="A calm corner of the therapy room"
      />
      {schemaScript(graph)}
    </>
  );
}
