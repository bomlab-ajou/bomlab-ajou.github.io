/* ---------------------------------------------------------------------------
 * PUBLICATIONS
 *
 * The list itself lives in `publications.json`, next to this file. To add a
 * paper, copy an entry there and edit it. Nothing else needs to change: the
 * year grouping, the type filter, and the "selected" list on the home page
 * are all derived from that array.
 *
 * The same file is published as https://bom.ajou.ac.kr/publications.json
 * (src/app/publications.json/route.ts), so other sites can build their own
 * publication lists from it. Media paths in it are relative to that origin.
 *
 * Author names matching `site.labAuthors` are emphasized automatically.
 * Mark equal contribution with the 0-based author indices in `equalContrib`,
 * and equal advising the same way in `equalAdvising`.
 * ------------------------------------------------------------------------- */

import data from "./publications.json";

export type PublicationType = "journal" | "conference" | "workshop" | "preprint";

/**
 * A figure or short looping clip shown with the paper on the home page. Files
 * live in /public/media/publications/, named after the publication `id`.
 */
export type Teaser = {
  /** Describes what is shown, for screen readers. */
  alt: string;
  /**
   * "contain" keeps a whole diagram visible on a white card; "cover" fills the
   * frame, which suits camera footage. Defaults to contain for images and cover
   * for video.
   */
  fit?: "contain" | "cover";
} & (
  | { kind: "image"; src: string }
  | {
      kind: "video";
      /** H.264 MP4, muted, a few seconds long. */
      src: string;
      /** Still frame shown until playback starts, and wherever the browser blocks autoplay. */
      poster: string;
    }
);

export type Publication = {
  id: string;
  title: string;
  authors: string[];
  /**
   * Journal or conference name, as it should be cited. Give conferences their
   * edition year, e.g. "Neural Information Processing Systems (NeurIPS 2026)";
   * a venue that names a year is shown without the `year` after it.
   */
  venue: string;
  year: number;
  type: PublicationType;
  /** e.g. "12(4), 331-344" */
  details?: string;
  doi?: string;
  arxiv?: string;
  /** Official proceedings or publisher page for the paper, shown as "Paper". */
  page?: string;
  /** Standalone project website. */
  project?: string;
  /** Path under /public, or an external URL. */
  pdf?: string;
  code?: string;
  /** e.g. "Spotlight", "Oral Presentation", "Best Paper Award" */
  award?: string;
  /** Featured on the home page. */
  selected?: boolean;
  teaser?: Teaser;
  /** 0-based indices of authors who contributed equally, marked "*". */
  equalContrib?: number[];
  /** 0-based indices of authors who advised equally, marked "§". */
  equalAdvising?: number[];
};

const types: readonly PublicationType[] = ["journal", "conference", "workshop", "preprint"];

/**
 * JSON carries no types, so check what TypeScript would have caught. A bad
 * entry stops the build with its id instead of rendering a broken card.
 */
function validate(entries: unknown[]): Publication[] {
  const seen = new Set<string>();
  for (const entry of entries as Publication[]) {
    const where = `publications.json: "${entry.id ?? "?"}"`;
    for (const key of ["id", "title", "venue"] as const) {
      if (typeof entry[key] !== "string" || !entry[key]) throw new Error(`${where} needs a ${key}`);
    }
    if (seen.has(entry.id)) throw new Error(`${where} is listed twice`);
    seen.add(entry.id);
    if (!Array.isArray(entry.authors) || entry.authors.length === 0) {
      throw new Error(`${where} needs authors`);
    }
    if (!Number.isInteger(entry.year)) throw new Error(`${where} needs a numeric year`);
    if (!types.includes(entry.type)) throw new Error(`${where} has an unknown type "${entry.type}"`);
    for (const key of ["equalContrib", "equalAdvising"] as const) {
      const marks = entry[key];
      if (marks && !marks.every((i) => Number.isInteger(i) && i >= 0 && i < entry.authors.length)) {
        throw new Error(`${where} has a ${key} index with no matching author`);
      }
    }
    const teaser = entry.teaser;
    if (teaser && !(teaser.kind === "image" || (teaser.kind === "video" && teaser.poster))) {
      throw new Error(`${where} has a teaser that is neither an image nor a video with a poster`);
    }
  }
  return entries as Publication[];
}

export const publications: Publication[] = validate(data);

export const publicationTypeLabels: Record<PublicationType, string> = {
  journal: "Journal",
  conference: "Conference",
  workshop: "Workshop",
  preprint: "Preprint",
};
