import Image from "next/image";
import { Container } from "@/components/container";
import { ExternalLink } from "@/components/publication-entry";
import { PageHeader } from "@/components/page-header";
import type { Publication } from "@/content/publications";
import { researchAreas } from "@/content/research";
import { site } from "@/content/site";
import { versioned } from "@/lib/asset-version";
import { pageMetadata } from "@/lib/metadata";
import { publicationLinks, publicationsByIds, shortVenue } from "@/lib/publications";

export const metadata = pageMetadata({
  title: "Research",
  description:
    "Body, Object, and Motion: dexterous manipulation and robot learning, 3D and 4D reconstruction, and video motion estimation, with the papers in each.",
  path: "/research/",
});

/** A still for the paper: the poster frame of a video teaser, or the figure itself. */
function Thumbnail({ publication }: { publication: Publication }) {
  const { teaser } = publication;
  return (
    <div className="relative aspect-video w-32 shrink-0 self-start overflow-hidden rounded-md border border-line bg-white sm:w-40">
      {teaser ? (
        <Image
          src={versioned(teaser.kind === "video" ? teaser.poster : teaser.src)}
          alt=""
          fill
          sizes="160px"
          className={
            (teaser.fit ?? (teaser.kind === "image" ? "contain" : "cover")) === "contain"
              ? "object-contain p-1.5"
              : "object-cover"
          }
        />
      ) : (
        // Older papers have no figure on file; the venue stands in for one, and
        // the text beside it then leaves the venue out.
        <span className="absolute inset-0 flex items-center justify-center bg-surface font-mono text-xs text-muted">
          {shortVenue(publication)}
        </span>
      )}
    </div>
  );
}

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Body, Object, Motion"
        lead={`Three directions, and the name of the lab. ${site.name} works on efficient algorithms for robot learning and high-dimensional computer vision. Each direction is listed below with its papers.`}
      />

      <Container className="pb-14 sm:pb-20">
        {researchAreas.map((area) => {
          const papers = publicationsByIds(area.publications, `research area "${area.slug}"`);
          return (
            <section
              key={area.slug}
              id={area.slug}
              className="scroll-mt-20 border-b border-line py-12 last:border-b-0 sm:py-14"
            >
              <div className="flex items-baseline gap-4 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="font-mono text-4xl leading-none font-medium text-accent/30 sm:text-5xl"
                >
                  {area.letter}
                </span>
                <h2 className="text-xl font-semibold tracking-tight text-balance sm:text-2xl">
                  {area.title}
                </h2>
              </div>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted text-pretty">
                {area.summary}
              </p>

              <ul className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">
                {papers.map((publication) => (
                  <li key={publication.id} className="flex gap-4">
                    <Thumbnail publication={publication} />
                    <div className="min-w-0">
                      <h3 className="text-[15px] leading-snug font-medium text-balance">
                        {publication.title}
                      </h3>
                      {publication.teaser ? (
                        <p className="mt-1 text-sm text-muted">{shortVenue(publication)}</p>
                      ) : null}
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {publicationLinks(publication).map((link) => (
                          <ExternalLink key={link.label} {...link} />
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </Container>
    </>
  );
}
