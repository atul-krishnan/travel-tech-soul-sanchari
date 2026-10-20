// schema.org builders shared by page templates. Pure functions so they can be unit tested.
import { site, socials } from "@/lib/site";

const abs = (path: string, base: string | URL) => new URL(path, base).href;

/** Stable @id so Article, WebSite and Organization objects point at one entity. */
export const organizationId = (base: string | URL) => abs("/#organization", base);

/** Inline publisher reference. Crawlers do not resolve a bare @id across pages, so name travels with it. */
export const publisherLd = (base: string | URL) => ({
  "@type": "Organization",
  "@id": organizationId(base),
  name: site.name,
  legalName: site.publisher,
  url: abs("/", base),
});

/** Publisher entity. `sameAs` and `legalName` keep Soul Sanchari distinct from similarly named businesses. */
export function organizationLd(base: string | URL) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(base),
    name: site.name,
    legalName: site.publisher,
    url: abs("/", base),
    logo: abs("/apple-touch-icon.png", base),
    description: site.description,
    founder: { "@type": "Person", name: site.editor, url: abs("/about", base) },
    sameAs: socials.filter((s) => s.label === "Instagram" || s.label === "YouTube").map((s) => s.href),
  };
}

export function websiteLd(base: string | URL) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: abs("/", base),
    inLanguage: "en-IN",
    publisher: publisherLd(base),
  };
}

export interface DatasetInput {
  name: string;
  description: string;
  url: string;
  author: string;
  keywords: string[];
  sources: { title: string; url: string }[];
  published?: Date;
  modified?: Date;
  temporalCoverage?: string;
  spatialCoverage?: string;
  variables: string[];
}

/** Dataset markup for data stories, so the cleaned tables are discoverable as a data source. */
export function datasetLd(input: DatasetInput, base: string | URL) {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: input.name,
    description: input.description,
    url: abs(input.url, base),
    creator: { "@type": "Person", name: input.author, url: abs("/about", base) },
    publisher: publisherLd(base),
    isBasedOn: input.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })),
    inLanguage: "en-IN",
    ...(input.keywords.length ? { keywords: input.keywords } : {}),
    ...(input.temporalCoverage ? { temporalCoverage: input.temporalCoverage } : {}),
    ...(input.spatialCoverage ? { spatialCoverage: { "@type": "Place", name: input.spatialCoverage } } : {}),
    ...(input.variables.length ? { variableMeasured: input.variables } : {}),
    ...(input.published ? { datePublished: input.published.toISOString() } : {}),
    ...(input.modified ? { dateModified: input.modified.toISOString() } : {}),
  };
}

export interface DestinationInput {
  name: string;
  description: string;
  url: string;
  image: string;
}

export function touristDestinationLd(input: DestinationInput, base: string | URL) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: input.name,
    description: input.description,
    url: abs(input.url, base),
    image: abs(input.image, base),
  };
}
