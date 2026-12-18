import type { Publication } from "@/content/publications";
import { isLabAuthor, publicationLinks } from "@/lib/publications";
import { cn } from "@/lib/utils";

export function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="label rounded border border-line px-2 py-1 text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {label}
    </a>
  );
}

/** Authors with lab members in bold and the equal-contribution and equal-advising marks. */
export function AuthorList({
  publication,
  className,
}: {
  publication: Publication;
  className?: string;
}) {
  const { authors, equalContrib, equalAdvising } = publication;
  return (
    <p className={cn("text-muted", className)}>
      {authors.map((author, index) => (
        <span key={`${author}-${index}`}>
          <span className={cn("whitespace-nowrap", isLabAuthor(author) && "font-medium text-ink")}>
            {author}
            {equalContrib?.includes(index) ? "*" : ""}
            {equalAdvising?.includes(index) ? "§" : ""}
          </span>
          {index < authors.length - 1 ? ", " : ""}
        </span>
      ))}
    </p>
  );
}

/** Explains whichever marks `AuthorList` drew; renders nothing when there are none. */
export function MarksLegend({
  publication,
  className,
}: {
  publication: Publication;
  className?: string;
}) {
  const notes = [
    publication.equalContrib?.length && "* Equal contribution",
    publication.equalAdvising?.length && "§ Equal advising",
  ].filter(Boolean);
  if (notes.length === 0) return null;
  return <p className={cn("text-xs text-muted", className)}>{notes.join(" · ")}</p>;
}

export function PublicationEntry({
  publication,
  omitYear = false,
}: {
  publication: Publication;
  /** Set when the surrounding list already groups entries under a year heading. */
  omitYear?: boolean;
}) {
  const { title, venue, year, details, award } = publication;
  const links = publicationLinks(publication);

  // A venue that carries its own edition year, e.g. "(ICLR 2027)" for a paper
  // filed under the year it was accepted, would read wrong with ", 2026" after it.
  const venueNamesYear = /\b(19|20)\d{2}\b/.test(venue);

  return (
    <article>
      <h3 className="text-[15px] leading-snug font-medium text-balance sm:text-base">{title}</h3>

      <AuthorList publication={publication} className="mt-1.5 text-sm leading-relaxed" />

      <p className="mt-1 text-sm text-muted">
        <span className="italic">{venue}</span>
        {details ? `, ${details}` : ""}
        {omitYear || venueNamesYear ? "" : `, ${year}`}
      </p>

      <MarksLegend publication={publication} className="mt-1" />

      {(links.length > 0 || award) && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {award ? (
            <span className="label rounded border border-accent/30 bg-accent-soft px-2 py-1 text-accent">
              {award}
            </span>
          ) : null}
          {links.map((link) => (
            <ExternalLink key={link.label} {...link} />
          ))}
        </div>
      )}
    </article>
  );
}
