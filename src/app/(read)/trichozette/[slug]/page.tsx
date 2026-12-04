import { notFound } from "next/navigation";
import { EditionView } from "@/components/gazette/EditionView";
import { coverLinesFor } from "@/components/gazette/Cover";
import { coverImage } from "@/components/gazette/art";
import { editionLabel, allEditions, canReadInFull, pageKicker, pageTitle, PUBLIC_PREVIEW_PAGES, TRICHOZETTE_ACCESS } from "@/content/gazette";
import { getArchive, getEditionBySlug, getEditions } from "@/content/gazette/loader";
import { getMemberContext } from "@/lib/member";
import { withPartnerLogos } from "@/lib/gazette-partners";
import { isReviewLink } from "@/lib/review";
import { adventLive } from "@/lib/advent-server";
import { absoluteUrl, breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";

/** Built-in editions are prerendered. Editions published from Studio render on request. */
export const dynamicParams = true;

export function generateStaticParams() {
  return allEditions.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEditionBySlug((await params).slug);
  if (!e) return {};
  return pageMetadata({
    title: `${e.title}: Trichozette, ${editionLabel(e)}`,
    description: e.standfirst,
    path: `/trichozette/${e.slug}`,
    og: {
      title: e.title,
      sub: e.fade,
      eyebrow: `Edition ${String(e.number).padStart(2, "0")}`,
      img: coverImage(e).src,
      variant: "cover",
      by: e.supportedBy?.name,
    },
    type: "article",
    published: e.published,
  });
}

export default async function EditionPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const found = await getEditionBySlug((await params).slug);
  if (!found) notFound();
  const edition = await withPartnerLogos(found);

  const [ctx, editions, archive] = await Promise.all([getMemberContext(), getEditions(), getArchive()]);
  // A private review link shows the whole edition to whoever holds it, signed in or not.
  const review = await isReviewLink(searchParams);
  const full = canReadInFull(ctx) || review || !!edition.openToAll;

  // Gated pages never leave the server for readers without access: only their titles do.
  // The gate carries the ways to join, so the edition's own join page isn't listed among them.
  // A partner's pages are always open, signed in or not: their sponsorship and feature are meant to be seen by everyone.
  const open = (p: (typeof edition.pages)[number], i: number) => i < PUBLIC_PREVIEW_PAGES || p.kind === "partner";
  const rest = edition.pages.filter((p, i) => !open(p, i));
  const shown = full ? edition.pages : edition.pages.filter(open);
  // The 12 Days of Christmas page is worked out for each reader: which doors are open and which they have claimed.
  const live = shown.some((p) => p.kind === "advent")
    ? // A private review link can look ahead too, so a brand can see its door before it opens.
      await adventLive({ userId: ctx.session?.user?.id ?? null, isAdmin: ctx.isAdmin || review }, await searchParams)
    : null;
  const visiblePages = live ? shown.map((p) => (p.kind === "advent" ? { ...p, live } : p)) : shown;
  const lockedTitles = full
    ? []
    : rest.filter((p) => p.kind !== "cta").map((p) => ({ kicker: pageKicker(p), title: pageTitle(p) }));

  return (
    <>
      <EditionView
        nextEdition={(() => {
          const list = edition.series === "archive" ? archive : editions;
          return list[(list.findIndex((e) => e.slug === edition.slug) + 1) % list.length];
        })()}
        edition={{ ...edition, pages: visiblePages }}
        lockedTitles={lockedTitles}
        signedIn={!!ctx.session}
        coverLines={coverLinesFor(edition)}
      />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "PublicationIssue",
            issueNumber: edition.number,
            name: `${edition.title}. ${edition.fade}`,
            description: edition.standfirst,
            datePublished: edition.published,
            url: absoluteUrl(`/trichozette/${edition.slug}`),
            isAccessibleForFree: TRICHOZETTE_ACCESS === "open",
            ...(TRICHOZETTE_ACCESS === "open"
              ? {}
              : { hasPart: { "@type": "WebPageElement", isAccessibleForFree: false, cssSelector: "[data-sheet]" } }),
            isPartOf: { "@type": "Periodical", name: "Trichozette", publisher: { "@type": "Organization", name: site.name } },
          },
          breadcrumbLd([
            { name: "Trichozette", path: "/trichozette" },
            { name: edition.title, path: `/trichozette/${edition.slug}` },
          ]),
        ]}
      />
    </>
  );
}
