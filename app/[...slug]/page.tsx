import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { allUrls, getPage } from "@/lib/content";
import { pageGraph } from "@/lib/schema";
import { PageTemplate, schemaScript } from "@/components/page-templates";

const BASE = "https://www.thementalhealth.in";
/* Post-submit and post-payment pages stay out of search. */
const HIDDEN = new Set(["/thank-you/", "/booking-confirmed/"]);

export const instant = false;

export function generateStaticParams() {
  return allUrls()
    .filter((u) => u !== "/")
    .map((u) => ({ slug: u.split("/").filter(Boolean) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const url = "/" + slug.join("/") + "/";
  const page = getPage(url);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `${BASE}${url}` },
    robots: HIDDEN.has(url) ? { index: false, follow: false } : undefined,
  };
}

export default async function Page({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const page = getPage("/" + slug.join("/") + "/");
  if (!page) notFound();
  return (
    <>
      <PageTemplate page={page} />
      {schemaScript(pageGraph(page))}
    </>
  );
}
