import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { PublicationBrowser } from "@/components/publication-browser";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { presentTypes, publicationCount, sortedPublications } from "@/lib/publications";

export const metadata = pageMetadata({
  title: "Publications",
  description: `Conference papers, workshop papers, and preprints from ${site.name}.`,
  path: "/publications/",
});

export default function PublicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title="Publications"
        lead={`${publicationCount} papers and counting. Names in bold are lab members; an asterisk (*) marks equal contribution and a section sign (§) equal advising.`}
      />

      <Container className="py-14 sm:py-16">
        <PublicationBrowser publications={sortedPublications} types={presentTypes} />
      </Container>
    </>
  );
}
