import Image from "next/image";
import Link from "next/link";
import { AdmissionsNotice } from "@/components/admissions-notice";
import { ButtonAnchor, ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { ArrowRightIcon, ArrowUpRightIcon, MailIcon } from "@/components/icons";
import { NewsList } from "@/components/news-list";
import { PublicationEntry } from "@/components/publication-entry";
import { PublicationTeaser } from "@/components/publication-teaser";
import { Section } from "@/components/section";
import { joinIntro, openings } from "@/content/join";
import { news } from "@/content/news";
import { featuredResearch } from "@/content/research";
import { site } from "@/content/site";
import { versioned } from "@/lib/asset-version";
import { pageMetadata } from "@/lib/metadata";
import { latestPublications } from "@/lib/publications";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({ description: site.description, path: "/" });

export default function HomePage() {
  const recentNews = news.slice(0, 3);

  return (
    <>
      <section className="border-b border-line bg-linear-to-b from-accent-soft/60 via-canvas to-canvas">
        <Container className="pt-10 pb-8">
          <p className="label text-accent">
            {site.fullName} · {site.university}
          </p>
          <h1 className="mt-4 max-w-4xl text-3xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem]">
            {site.tagline}
          </h1>
          <p className="mt-4 max-w-4xl text-base leading-relaxed text-muted text-pretty">
            {site.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {site.recruiting.active ? (
              <Link
                href="/join"
                className="label group inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 text-accent transition-colors hover:border-accent/60"
              >
                <span className="size-1.5 rounded-full bg-accent" />
                {site.recruiting.label}
                <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ) : null}
            <p className="text-sm text-muted">
              A member lab of the{" "}
              <a
                href={site.group.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {site.group.name} ({site.group.short})
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            </p>
          </div>
        </Container>
      </section>

      {/* Kept short on purpose: the three newest papers should be on screen
          when the page opens, so the heading is a single line. */}
      <section aria-labelledby="latest-papers">
        <Container className="pt-8 pb-16 sm:pb-20">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 id="latest-papers" className="text-xl font-semibold tracking-tight sm:text-2xl">
              Latest papers
            </h2>
            <Link
              href="/publications"
              className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
            >
              All publications
              <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <ul className="mt-5 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {latestPublications.map((publication) => (
              <li key={publication.id}>
                {publication.teaser ? (
                  <PublicationTeaser
                    teaser={publication.teaser}
                    sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 300px"
                    className="mb-4"
                  />
                ) : null}
                <PublicationEntry publication={publication} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section
        eyebrow="Research"
        title="What we work on"
        link={{ href: "/research", label: "Papers by area" }}
      >
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
          {featuredResearch.map((area) => (
            <Link
              key={area.slug}
              href={`/research#${area.slug}`}
              className="group flex flex-col bg-canvas transition-colors hover:bg-surface"
            >
              {area.image ? (
                <div className="relative aspect-[3/2] overflow-hidden border-b border-line bg-surface">
                  <Image
                    src={versioned(area.image.src)}
                    alt={area.image.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 33vw, 320px"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-6 md:p-5 lg:p-7">
                <span
                  aria-hidden="true"
                  className="font-mono text-3xl leading-none font-medium text-accent/30"
                >
                  {area.letter}
                </span>
                <h3 className="mt-4 text-lg leading-snug font-medium tracking-tight text-balance">
                  {area.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted text-pretty">
                  {area.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-accent">
                  Read more
                  <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {recentNews.length > 0 ? (
        <Section eyebrow="News" title="Recently" link={{ href: "/news", label: "All news" }}>
          <div className="border-t border-line">
            <NewsList items={recentNews} compact />
          </div>
        </Section>
      ) : null}

      <section className="border-t border-line bg-surface">
        <Container className="py-16 sm:py-24">
          <p className="label text-accent">Join us</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            We are recruiting graduate students and undergraduate researchers.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted text-pretty">
            {joinIntro[1]}
          </p>

          <AdmissionsNotice className="mt-9" />

          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {openings.map((opening) => (
              <li key={opening.title} className="border-t border-line pt-5">
                {/* Badge above the title so it lands in the same place in every
                    card, whatever length the title wraps to. */}
                <p className={cn("label", opening.open ? "text-accent" : "text-muted")}>
                  {opening.open ? "Open" : "Closed"}
                </p>
                <h3 className="mt-2.5 text-[15px] font-medium tracking-tight text-balance">
                  {opening.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted text-pretty">
                  {opening.summary}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="/join">
              How to apply
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonAnchor href={`mailto:${site.contact.email}`} variant="secondary">
              <MailIcon className="size-4" />
              {site.contact.email}
            </ButtonAnchor>
          </div>
        </Container>
      </section>

    </>
  );
}
