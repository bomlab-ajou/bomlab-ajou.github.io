import {
  publications,
  type Publication,
  type PublicationType,
} from "@/content/publications";
import { site } from "@/content/site";
import { groupBy } from "@/lib/utils";

const labAuthorSet = new Set<string>(site.labAuthors);

/** Authors listed in `site.labAuthors` are emphasized in the citation line. */
export function isLabAuthor(name: string): boolean {
  return labAuthorSet.has(name);
}

/**
 * Newest first. `Array.prototype.sort` is stable, so entries within the same
 * year keep the order they are written in `content/publications.ts`.
 */
export const sortedPublications: Publication[] = [...publications].sort(
  (a, b) => b.year - a.year,
);

/** The newest papers, shown first on the home page. */
export const latestPublications = sortedPublications.slice(0, 3);

const publicationsById = new Map(publications.map((p) => [p.id, p]));

/** Looks papers up by id and fails the build on an id that is not in the list. */
export function publicationsByIds(ids: readonly string[], where: string): Publication[] {
  return ids.map((id) => {
    const publication = publicationsById.get(id);
    if (!publication) throw new Error(`${where}: no publication with id "${id}"`);
    return publication;
  });
}

// Rendered in this order, skipping whatever the entry does not define.
const linkFields = [
  ["page", "Paper"],
  ["pdf", "PDF"],
  ["doi", "DOI"],
  ["arxiv", "arXiv"],
  ["project", "Project"],
  ["code", "Code"],
] as const;

export function publicationLinks(publication: Publication) {
  return linkFields
    .filter(([field]) => publication[field])
    .map(([field, label]) => ({ href: publication[field] as string, label }));
}

/**
 * The venue as people say it, e.g. "ICLR 2027", or "CVPR 2024 Workshop" for a
 * workshop held at CVPR, falling back to "Preprint" or the year.
 */
export function shortVenue(publication: Publication): string {
  const { venue, year, type } = publication;
  const inParens = venue.match(/\(([^()]*\b(?:19|20)\d{2})\)\s*$/);
  if (inParens) return inParens[1];
  const leading = venue.match(/\b([A-Z][A-Za-z]*) ((?:19|20)\d{2})\b/);
  if (leading) return `${leading[1]} ${leading[2]}${type === "workshop" ? " Workshop" : ""}`;
  return type === "preprint" ? "Preprint" : String(year);
}

export function groupByYear(items: Publication[]) {
  return groupBy(items, (item) => item.year);
}

/** Only the types actually present, so the filter never offers an empty result. */
export const presentTypes: PublicationType[] = (
  ["journal", "conference", "workshop", "preprint"] as const
).filter((type) => publications.some((p) => p.type === type));

export const publicationCount = publications.length;
