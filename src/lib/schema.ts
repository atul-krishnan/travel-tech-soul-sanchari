// schema.org builders shared by page templates. Pure functions so they can be unit tested.
import { editorProfiles, site, socials } from "@/lib/site";

const abs = (path: string, base: string | URL) => new URL(path, base).href;

/** Stable @id so Article, WebSite and Organization objects point at one entity. */
export const organizationId = (base: string | URL) => abs("/#organization", base);

/** Stable @id for the editor, defined in full on /about. */
export const personId = (base: string | URL) => abs("/about#atul-krishnan", base);

/** Inline reference to the editor. Name and URL travel with the @id for the same reason as publisherLd. */
export const editorRef = (base: string | URL) => ({
  "@type": "Person",
  "@id": personId(base),
  name: site.editor,
  url: abs("/about", base),
});

/** The editor as a full entity, for /about. */
export function personLd(base: string | URL, image?: string) {
  return {
    "@context": "https://schema.org",
    ...editorRef(base),
    jobTitle: "Founder and editor",
    worksFor: { "@id": organizationId(base) },
    ...(image ? { image: abs(image, base) } : {}),
    ...(editorProfiles.length ? { sameAs: editorProfiles } : {}),
  };
}

/** Author for a byline: the editor's entity, the publication for desk pieces, or a named person. */
export function authorLd(name: string, base: string | URL) {
  if (name === site.editor) return editorRef(base);
  if (name === site.desk) return publisherLd(base);
  return { "@type": "Person", name };
}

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
    logo: { "@type": "ImageObject", url: abs("/logo-512.png", base), width: 512, height: 512 },
    description: site.description,
    founder: editorRef(base),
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
    creator: authorLd(input.author, base),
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
