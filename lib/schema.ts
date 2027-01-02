import { site, andheri } from "@/lib/site-config";
import type { PageContent } from "@/lib/content";

const BASE = "https://www.thementalhealth.in";

/* The Andheri West consulting room, nested under the main practice. */
function andheriClinic() {
  return {
    "@type": "MedicalClinic",
    "@id": `${BASE}/#andheri-west`,
    name: `${site.name}, ${andheri.label}`,
    telephone: `+91-${site.phoneDisplay.replaceAll(" ", "")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: andheri.streetAddress,
      addressLocality: andheri.locality,
      addressRegion: "Maharashtra",
      postalCode: andheri.postalCode,
      addressCountry: "IN",
    },
    url: `${BASE}/contact/`,
    hasMap: andheri.mapsUrl,
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: [...andheri.days], opens: andheri.opens, closes: andheri.closes },
    ],
    parentOrganization: { "@id": `${BASE}/#practice` },
    employee: { "@id": `${BASE}/#dr-mithila-desai` },
    areaServed: ["Andheri", "Lokhandwala", "Versova", "Jogeshwari", "Mumbai"],
  };
}

function practice() {
  return {
    "@type": "MedicalClinic",
    "@id": `${BASE}/#practice`,
    name: site.name,
    alternateName: "Dr Mithila Desai's Power Of Mind Clinic",
    telephone: `+91-${site.phoneDisplay.replaceAll(" ", "")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "17, Shraddha SBI Staff Gulmohar CHS, Gulmohar Road, Shimpoli",
      addressLocality: "Borivali West, Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400092",
      addressCountry: "IN",
    },
    url: `${BASE}/`,
    email: site.email,
    hasMap: site.mapsUrl,
    priceRange: "₹₹",
    isAcceptingNewPatients: true,
    availableLanguage: ["English", "Hindi"],
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:30", closes: "14:30" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Thursday", "Friday", "Saturday"], opens: "15:30", closes: "19:30" },
    ],
    department: [andheriClinic()],
    founder: { "@id": `${BASE}/#dr-mithila-desai` },
    employee: { "@id": `${BASE}/#dr-mithila-desai` },
    knowsAbout: ["anxiety", "depression", "stress and burnout", "trauma", "relationship and couples counselling", "child and teen therapy", "psychological assessment", "career guidance", "addiction and habits", "online therapy"],
    sameAs: [site.mapsUrl, site.instagram],
    areaServed: [
      "Borivali",
      "Kandivali",
      "Dahisar",
      "Malad",
      "Goregaon",
      "Mira Road",
      "Andheri",
      "Lokhandwala",
      "Mumbai",
      "Online, across India and abroad",
    ],
  };
}

function doctor() {
  return {
    "@type": "Person",
    "@id": `${BASE}/#dr-mithila-desai`,
    name: "Mithila Desai",
    honorificPrefix: "Dr.",
    honorificSuffix: "PhD",
    jobTitle: "Clinical Psychologist",
    worksFor: { "@id": `${BASE}/#practice` },
    knowsLanguage: ["en", "hi"],
    url: `${BASE}/dr-mithila-desai/`,
    description: "Clinical psychologist in Borivali West and Andheri West, Mumbai, in practice since 1989. Talking therapy and psychological assessment for adults, teenagers, children, couples and families, in person and online.",
    award: "ELLE India Mental Health Expert of the Year, 2026",
    knowsAbout: ["clinical psychology", "psychotherapy", "psychological assessment", "mindfulness", "career guidance"],
    sameAs: [site.instagram],
  };
}

/* One @graph per page. */
export function pageGraph(page: PageContent, breadcrumbs?: unknown) {
  const url = `${BASE}${page.url}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      url: BASE,
      name: site.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${BASE}/#practice` },
    },
    practice(),
    doctor(),
    {
      "@type": page.schema,
      "@id": `${url}#page`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${BASE}/#website` },
      about: { "@id": `${BASE}/#practice` },
      reviewedBy: { "@id": `${BASE}/#dr-mithila-desai` },
      ...(page.schema === "ProfilePage"
        ? { mainEntity: { "@id": `${BASE}/#dr-mithila-desai` } }
        : {}),
    },
    ...(breadcrumbs ? [breadcrumbs as Record<string, unknown>] : []),
  ];
  if (page.schema === "BlogPosting")
    graph[3] = {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      url,
      headline: page.title,
      description: page.description,
      inLanguage: "en-IN",
      articleSection: page.category,
      ...(page.datePublished ? { datePublished: page.datePublished } : {}),
      ...(page.dateModified ? { dateModified: page.dateModified } : {}),
      author: { "@id": `${BASE}/#dr-mithila-desai` },
      reviewedBy: { "@id": `${BASE}/#dr-mithila-desai` },
      publisher: { "@id": `${BASE}/#practice` },
      isPartOf: { "@id": `${BASE}/#website` },
    };
  if (page.html.includes('class="faq"'))
    graph.push({ "@type": "FAQPage", "@id": `${url}#faq`, isPartOf: { "@id": `${url}#page` } });
  return { "@context": "https://schema.org", "@graph": graph };
}

/* Homepage graph: the site, the practice and the doctor. */
export function homeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BASE}/#website`,
        url: BASE,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": `${BASE}/#practice` },
      },
      practice(),
      doctor(),
      {
        "@type": "MedicalWebPage",
        "@id": `${BASE}/#page`,
        url: `${BASE}/`,
        name: "The Mental Health · Dr. Mithila Desai, Clinical Psychologist",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${BASE}/#website` },
        about: { "@id": `${BASE}/#practice` },
        reviewedBy: { "@id": `${BASE}/#dr-mithila-desai` },
      },
    ],
  };
}
