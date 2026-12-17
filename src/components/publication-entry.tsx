import type { Publication } from "@/content/publications";
import { isLabAuthor } from "@/lib/publications";
import { cn } from "@/lib/utils";

function ExternalLink({ href, label }: { href: string; label: string }) {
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

export function PublicationEntry({
  publication,
  omitYear = false,
}: {
  publication: Publication;
  /** Set when the surrounding list already groups entries under a year heading. */
  omitYear?: boolean;
}) {
  const { title, authors, venue, year, details, award, equalContrib, equalAdvising } =
    publication;

  // Rendered in this order, skipping whatever the entry does not define.
  const linkFields = [
    ["page", "Paper"],
    ["pdf", "PDF"],
    ["doi", "DOI"],
    ["arxiv", "arXiv"],
    ["project", "Project"],
    ["code", "Code"],
  ] as const;

  const links = linkFields
    .filter(([field]) => publication[field])
    .map(([field, label]) => ({ href: publication[field] as string, label }));

  const hasEqualContrib = Boolean(equalContrib?.length);
  const hasEqualAdvising = Boolean(equalAdvising?.length);

  // A venue that carries its own edition year, e.g. "(ICLR 2027)" for a paper
  // filed under the year it was accepted, would read wrong with ", 2026" after it.
  const venueNamesYear = /\b(19|20)\d{2}\b/.test(venue);

  return (
    <article>
      <h3 className="text-[15px] leading-snug font-medium text-balance sm:text-base">{title}</h3>

      <p className="mt-1.5 text-sm leading-relaxed text-muted">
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

      <p className="mt-1 text-sm text-muted">
        <span className="italic">{venue}</span>
        {details ? `, ${details}` : ""}
        {omitYear || venueNamesYear ? "" : `, ${year}`}
      </p>

      {hasEqualContrib || hasEqualAdvising ? (
        <p className="mt-1 text-xs text-muted">
          {[hasEqualContrib && "* Equal contribution", hasEqualAdvising && "§ Equal advising"]
            .filter(Boolean)
            .join(" · ")}
        </p>
      ) : null}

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
