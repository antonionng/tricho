"use client";

import { AdventSection } from "@/components/advent/AdventSection";
import { Baubles, CandyStripe, GiftRibbon, Holly, LightString, PineGarland, Stars, TreeCluster, Wreath } from "@/components/advent/Festive";
import { Snow } from "@/components/advent/Snow";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, Lock } from "lucide-react";
import { editionLabel, GATE, pageKicker, pageTitle, type Edition, type Page } from "@/content/gazette";
import { Body, Kicker } from "./Prose";
import { Gallery } from "./Gallery";
import { People } from "./People";
import { BroughtBy, Partners } from "./Partners";
import { PartnerFeature } from "./PartnerFeature";
import { JoinCta, OfferCards } from "./JoinCta";
import { creditLine } from "@/content/images";
import { ParallaxImage, Rise } from "./Parallax";
import { artFor, coverImage, img } from "./art";
import { gazetteFonts } from "./fonts";
import { cn } from "@/lib/utils";

const DISCIPLINE = { cosmetic: "Cosmetic", clinical: "Clinical · Trichology", medical: "Medical" } as const;

/** One Christmas touch for the top of a page, chosen by the kind of page so no two neighbours match. */
function FestiveTrim({ kind, n }: { kind: Page["kind"]; n: number }) {
  const top = "pointer-events-none absolute z-10";
  switch (kind) {
    case "letter":
      return <Holly className={cn(top, "left-1/2 top-6 h-14 w-24 -translate-x-1/2 md:top-12")} />;
    case "perspectives":
      return <Baubles className={cn(top, "right-4 top-0 h-[92px] w-40 sm:right-12 sm:h-[124px] sm:w-[216px]")} />;
    case "glance":
      return <Stars className={cn(top, "right-4 top-6 h-20 w-40 sm:right-14 sm:h-24 sm:w-48")} />;
    case "interactive":
      return <CandyStripe className={cn(top, "inset-x-0 top-0")} />;
    case "cta":
      return <GiftRibbon className={cn(top, "inset-x-0 top-0")} />;
    case "news":
      return <PineGarland swags={3} className={cn(top, "inset-x-0 top-0")} />;
    default:
      // Articles take turns: a pine garland, hanging baubles, then a candy stripe.
      return n % 3 === 0 ? (
        <PineGarland swags={3} className={cn(top, "inset-x-0 top-0")} />
      ) : n % 3 === 1 ? (
        <Baubles className={cn(top, "right-4 top-0 h-[92px] w-40 sm:right-12 sm:h-[124px] sm:w-[216px]")} />
      ) : (
        <CandyStripe className={cn(top, "inset-x-0 top-0")} />
      );
  }
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */
function ArticleHero({ edition, page, index }: { edition: Edition; page: Extract<Page, { kind: "article" }>; index: number }) {
  const art = artFor(edition, page, index);
  return (
    <section id={`feature-${index}`} className="scroll-mt-14">
      <ParallaxImage src={img(art, 2000)} alt={art.alt} className="h-[100svh]" priority={index === 0}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/10 to-black/80" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-14 text-white sm:px-10 lg:px-16 lg:pb-20">
          <Rise>
            <Kicker light>{page.kicker}</Kicker>
          </Rise>
          <Rise delay={80}>
            <h2
              className="mag-didone mt-5 max-w-5xl font-medium leading-[0.88] tracking-[-0.025em]"
              style={{ fontSize: "clamp(44px, min(9vw, 10svh), 132px)" }}
            >
              {page.title}
            </h2>
          </Rise>
          <Rise delay={160}>
            <p className="mag-didone mt-6 max-w-2xl italic leading-[1.3] text-white/85" style={{ fontSize: "clamp(19px, 3svh, 26px)" }}>
              {page.standfirst}
            </p>
          </Rise>
          <p className="mag-caps mt-8 text-[9px] text-white/55">{creditLine(art)}</p>
        </div>
      </ParallaxImage>
      <div className="bg-[#fbfaf7] px-5 py-20 sm:px-10 md:py-28">
        <div className="mx-auto max-w-[680px]">
          <p className="mag-caps mb-10 text-[9px] text-black/50">Words by the Trichollective editorial team</p>
          <Body blocks={page.blocks} />
        </div>
      </div>
    </section>
  );
}

function ArticleSplit({ edition, page, index }: { edition: Edition; page: Extract<Page, { kind: "article" }>; index: number }) {
  const art = artFor(edition, page, index);
  return (
    <section id={`feature-${index}`} className="scroll-mt-14 bg-[#fbfaf7]">
      <div className="lg:grid lg:grid-cols-2">
        {/* The photograph stays put while the story scrolls past it. */}
        <div className="relative h-[80svh] lg:sticky lg:top-0 lg:h-[100svh]">
          <Image src={img(art, 1600)} alt={art.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="mag-bw object-cover" />
          <p className="mag-caps absolute bottom-6 left-6 text-[9px] text-white/70">{creditLine(art)}</p>
        </div>
        <div className="px-5 py-16 sm:px-10 lg:px-16 lg:py-28">
          <Rise>
            <Kicker>{page.kicker}</Kicker>
          </Rise>
          <Rise delay={80}>
            <h2 className="mag-didone mt-5 text-[52px] font-medium leading-[0.92] tracking-[-0.02em] sm:text-[68px]">{page.title}</h2>
          </Rise>
          <Rise delay={140}>
            <p className="mag-didone mt-6 text-[22px] italic leading-[1.3] text-black/80">{page.standfirst}</p>
          </Rise>
          <span className="my-10 block h-px w-14 bg-black" />
          <div className="max-w-[620px]">
            <Body blocks={page.blocks} wide />
          </div>
        </div>
      </div>
    </section>
  );
}

function Letter({ page, index }: { page: Extract<Page, { kind: "letter" }>; index: number }) {
  return (
    <section id={`feature-${index}`} className="scroll-mt-14 bg-[#fbfaf7] px-5 py-24 sm:px-10 md:py-36">
      <div className="mx-auto max-w-[680px]">
        <Rise className="text-center">
          <Kicker>From the editors</Kicker>
          <h2 className="mag-didone mt-6 text-[54px] italic leading-[0.95] sm:text-[76px]">{page.title}</h2>
          <span className="mx-auto mt-10 block h-px w-14 bg-black" />
        </Rise>
        <div className="mt-12">
          <Body blocks={page.blocks} />
          <p className="mag-didone mt-8 text-right text-[24px] italic">{page.signoff}</p>
        </div>
      </div>
    </section>
  );
}

function Spread({ edition, page, index }: { edition: Edition; page: Extract<Page, { kind: "image" }>; index: number }) {
  const art = artFor(edition, page, index);
  return (
    <section id={`feature-${index}`} className="scroll-mt-14">
      <ParallaxImage src={img(art, 2000)} alt={art.alt} className="h-[92svh]" strength={0.22}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <Rise className="absolute inset-x-0 bottom-0 px-5 pb-14 text-white sm:px-10 lg:px-16">
          <span className="mb-6 block h-px w-14 bg-white" />
          <p className="mag-didone max-w-4xl text-[30px] italic leading-[1.15] sm:text-[44px]">{page.caption}</p>
          <p className="mag-caps mt-6 text-[9px] text-white/55">{creditLine(art)}</p>
        </Rise>
      </ParallaxImage>
    </section>
  );
}

function Glance({ page, index }: { page: Extract<Page, { kind: "glance" }>; index: number }) {
  return (
    <section id={`feature-${index}`} className="scroll-mt-14 bg-[#0a0a0a] px-5 py-24 text-white sm:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Rise>
          <Kicker light>{page.kicker}</Kicker>
          <h2 className="mag-didone mt-5 max-w-4xl text-[48px] font-medium leading-[0.95] tracking-[-0.02em] sm:text-[72px]">{page.title}</h2>
        </Rise>
        <ol className="mt-16 border-t border-white/25">
          {page.rows.map((r, i) => (
            <Rise key={r.label} delay={i * 50}>
              <li className="grid gap-3 border-b border-white/15 py-7 md:grid-cols-12 md:gap-8">
                <span className="mag-didone text-[44px] leading-none text-white/35 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <p className="mag-caps text-[10px] text-white/60 md:col-span-3 md:pt-3">{r.label}</p>
                <div className="md:col-span-8 md:pt-1">
                  <p className="mag-serif text-[19px] leading-[1.55] text-white/90">{r.value}</p>
                  {r.href ? (
                    <Link href={r.href} className="mag-caps mt-4 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-[10px] text-white transition hover:border-white">
                      Reserve your place <ArrowRight className="h-3 w-3" aria-hidden />
                    </Link>
                  ) : null}
                </div>
              </li>
            </Rise>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Interactive({ page, index }: { page: Extract<Page, { kind: "interactive" }>; index: number }) {
  return (
    <section id={`feature-${index}`} className="scroll-mt-14 bg-[#efeee9] px-5 py-24 sm:px-10 md:py-32">
      <div className="mx-auto max-w-[760px]">
        <Rise className="text-center">
          <Kicker>{page.kicker}</Kicker>
          <h2 className="mag-didone mt-5 text-[52px] font-medium leading-[0.95] tracking-[-0.02em] sm:text-[72px]">{page.title}</h2>
          <p className="mag-didone mx-auto mt-6 max-w-xl text-[22px] italic leading-[1.3] text-black/75">{page.intro}</p>
        </Rise>
        <div className="mt-14">
          <Body blocks={page.blocks} drop={false} />
        </div>
      </div>
    </section>
  );
}

function Perspectives({ edition, page, index }: { edition: Edition; page: Extract<Page, { kind: "perspectives" }>; index: number }) {
  return (
    <section id={`feature-${index}`} className="scroll-mt-14 bg-[#fbfaf7] px-5 py-24 sm:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Rise className="max-w-4xl">
          <Kicker>{page.kicker}</Kicker>
          <h2 className="mag-didone mt-5 text-[52px] font-medium leading-[0.92] tracking-[-0.02em] sm:text-[80px]">{page.title}</h2>
          <p className="mag-didone mt-6 text-[22px] italic leading-[1.3] text-black/75">{page.intro}</p>
        </Rise>
        <div className="mt-16 grid gap-12 lg:grid-cols-3 lg:gap-10">
          {page.views.map((v, vi) => {
            const art = artFor(edition, page, index * 3 + vi + 11);
            return (
              <Rise key={v.discipline} delay={vi * 100}>
                <article>
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image src={img(art, 900)} alt={art.alt} fill sizes="(min-width:1024px) 30vw, 100vw" className="mag-bw object-cover transition-transform duration-[1.2s] hover:scale-[1.04]" />
                    <p className="mag-caps absolute left-4 top-4 bg-[#fbfaf7] px-2.5 py-1.5 text-[9px]">{DISCIPLINE[v.discipline]}</p>
                  </div>
                  <h3 className="mag-didone mt-6 text-[30px] italic leading-[1.05]">{v.heading}</h3>
                  <div className="mt-4">
                    <Body blocks={v.blocks} drop={false} wide />
                  </div>
                </article>
              </Rise>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Dispatches({ page, index }: { page: Extract<Page, { kind: "news" }>; index: number }) {
  return (
    <section id={`feature-${index}`} className="scroll-mt-14 bg-[#fbfaf7] px-5 py-24 sm:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Rise className="flex flex-col gap-4 border-b-2 border-black pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>{page.kicker}</Kicker>
            <h2 className="mag-didone mt-4 text-[56px] font-medium leading-[0.9] tracking-[-0.02em] sm:text-[88px]">Dispatches</h2>
          </div>
          <p className="mag-didone max-w-md text-[19px] italic leading-snug text-black/70">{page.intro}</p>
        </Rise>
        <div className="grid md:grid-cols-2 lg:grid-cols-3">
          {page.items.map((n, i) => (
            <Rise key={n.id} delay={i * 60}>
              <article className={cn("h-full border-b border-black/20 py-8 md:px-6", i % 3 !== 0 && "lg:border-l", i % 2 !== 0 && "md:border-l lg:border-l-0", i % 3 !== 0 && "lg:border-l")}>
                <p className="mag-caps text-[10px] leading-relaxed text-black/70">
                  {n.date.split("-").reverse().join(".")} · {n.source}
                </p>
                {/* News headlines are long sentences, so they use the reading serif: Bodoni's hairlines break up at this size. */}
                <h3 className="mag-serif mt-3 text-[21px] font-semibold leading-[1.28] tracking-[-0.005em]">{n.headline}</h3>
                <p className="mag-serif mt-4 text-[16px] leading-[1.6] text-black/80">{n.summary}</p>
                <p className="mag-serif mt-4 border-l border-black pl-4 text-[15px] italic leading-[1.55]">{n.whyItMatters}</p>
                <a href={n.url} target="_blank" rel="noopener nofollow" className="mag-caps mt-5 inline-flex items-center gap-1.5 text-[9px] underline underline-offset-4">
                  Read the source <ArrowRight className="h-3 w-3" />
                </a>
              </article>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

function Section({ edition, page, index, articleCount, signedIn }: { edition: Edition; page: Page; index: number; articleCount: number; signedIn: boolean }) {
  switch (page.kind) {
    case "article":
      return articleCount % 2 === 0 ? <ArticleHero edition={edition} page={page} index={index} /> : <ArticleSplit edition={edition} page={page} index={index} />;
    case "letter":
      return <Letter page={page} index={index} />;
    case "image":
      return <Spread edition={edition} page={page} index={index} />;
    case "glance":
      return <Glance page={page} index={index} />;
    case "interactive":
      return <Interactive page={page} index={index} />;
    case "perspectives":
      return <Perspectives edition={edition} page={page} index={index} />;
    case "news":
      return <Dispatches page={page} index={index} />;
    case "gallery":
      return <Gallery page={page} index={index} />;
    case "people":
      return <People page={page} index={index} />;
    case "partners":
      return <Partners page={page} index={index} />;
    case "partner":
      return <PartnerFeature page={page} index={index} />;
    case "advent":
      return <AdventSection page={page} index={index} slug={edition.slug} />;
    case "cta":
      return <JoinCta page={page} index={index} slug={edition.slug} signedIn={signedIn} />;
  }
}

/* ------------------------------------------------------------------ */
/* The edition                                                         */
/* ------------------------------------------------------------------ */
export function ScrollEdition({
  edition,
  lockedTitles,
  signedIn,
  coverLines,
  nextEdition,
  onPrint,
}: {
  edition: Edition;
  lockedTitles: { kicker: string; title: string }[];
  signedIn: boolean;
  coverLines: string[];
  nextEdition?: Edition;
  onPrint?: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setSolid(window.scrollY > window.innerHeight * 0.85);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cover = coverImage(edition);
  const published =
    edition.series === "archive"
      ? `Looking back at ${edition.period}`
      : new Date(edition.published).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  let articles = 0;

  return (
    <div className={cn("mag bg-[#fbfaf7] text-black", gazetteFonts)}>
      {/* Top bar */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          solid ? "bg-[#fbfaf7]/92 text-black backdrop-blur-xl" : "bg-transparent text-white"
        )}
      >
        <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-8">
          <Link href="/trichozette" className="mag-caps inline-flex items-center gap-2 text-[10px]">
            <ArrowLeft className="h-4 w-4" /> <span className="hidden sm:inline">Trichozette</span>
          </Link>
          <p className={cn("mag-didone truncate text-[18px] italic transition-opacity", solid ? "opacity-100" : "opacity-0")}>{edition.title}</p>
          <div className="flex items-center gap-5">
            {onPrint && (
              <button type="button" onClick={onPrint} className="mag-caps hidden items-center gap-2 text-[10px] lg:inline-flex">
                <BookOpen className="h-4 w-4" /> Print edition
              </button>
            )}
            <Link href="/" className="mag-caps text-[10px]">Trichollective</Link>
          </div>
        </div>
        <div className="h-px bg-current/15">
          <div className="h-px bg-current" style={{ width: `${progress * 100}%` }} />
        </div>
      </header>

      {/* Cover */}
      <ParallaxImage src={img(cover, 2200)} alt={cover.alt} className="h-[100svh]" priority strength={0.12}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/5 to-black/70" />
        {edition.festive === "christmas" && (
          <>
            <Snow className="pointer-events-none absolute inset-0 h-full w-full" />
            {/* Fairy lights along the very top edge, shallow enough to stay clear of the bar's links. */}
            <LightString swags={3} depth={10} className="absolute inset-x-0 -top-1.5 flex sm:hidden" />
            <LightString swags={6} depth={12} className="absolute inset-x-0 -top-1.5 hidden sm:flex" />
            {/* Kept clear of the sponsor's mark, which sits in the bottom-right corner. */}
            <TreeCluster
              className={cn(
                "pointer-events-none absolute right-8 hidden opacity-95 md:block lg:right-14 [@media(max-height:720px)]:hidden",
                edition.supportedBy ? "bottom-52 h-[150px] w-[160px] [@media(max-height:860px)]:hidden" : "bottom-24 h-[190px] w-[200px]"
              )}
            />
          </>
        )}
        <div className="absolute inset-x-0 top-16 flex justify-between px-5 mag-caps text-[9px] text-white/80 sm:px-10 sm:text-[10px]">
          <span>{editionLabel(edition)}</span>
          <span>{published}</span>
          <span className="hidden sm:inline">Trichollective</span>
        </div>
        <h1
          className="mag-didone absolute inset-x-0 top-[5.5rem] animate-rise text-center font-medium uppercase leading-[0.8] tracking-[-0.02em] text-white"
          style={{ fontSize: "min(13.6vw, 17svh)" }}
        >
          Trichozette
        </h1>
        <div className="absolute inset-x-0 bottom-0 px-5 pb-10 text-white sm:px-10 sm:pb-14">
          {/* Cover lines sit in the same flow as the title, so long lines can never run into it. */}
          {coverLines.length > 0 && (
            <div className="mb-10 hidden max-w-6xl gap-x-10 border-t border-white/30 pt-5 [text-shadow:0_1px_14px_rgba(0,0,0,0.55)] sm:grid sm:grid-cols-3 [@media(max-height:720px)]:hidden">
              {coverLines.map((l, i) => (
                <div key={l} className="animate-rise" style={{ animationDelay: `${300 + i * 120}ms` }}>
                  <p className="mag-caps text-[10px] text-white/70">{i === 0 ? "Inside" : "Plus"}</p>
                  <p className="mag-didone mt-2 line-clamp-3 text-[21px] italic leading-[1.15] lg:text-[23px]">{l}</p>
                </div>
              ))}
            </div>
          )}
          <p className="mag-caps flex items-center gap-3 text-[10px] text-white/75">
            {edition.festive === "christmas" && <Wreath className="h-12 w-10" />}
            {edition.theme}
          </p>
          <p className="mag-didone mt-3 font-medium leading-[0.86] tracking-[-0.025em]" style={{ fontSize: "min(14vw, 11svh)" }}>
            {edition.title}
          </p>
          <div className="mt-4 flex items-end justify-between gap-6">
            <p className="mag-didone max-w-2xl italic leading-[1.2] text-white/85" style={{ fontSize: "clamp(20px, 3.4svh, 32px)" }}>
              {edition.fade}
            </p>
            <div className="hidden shrink-0 flex-col items-end gap-6 sm:flex">
              {edition.supportedBy && <BroughtBy by={edition.supportedBy} light />}
              <a href="#contents" className="mag-caps inline-flex items-center gap-2 text-[10px] text-white/80">
                Scroll to read <ArrowDown className="h-4 w-4 animate-bounce" />
              </a>
            </div>
          </div>
          {edition.supportedBy && (
            <div className="mt-6 sm:hidden">
              <BroughtBy by={edition.supportedBy} light />
            </div>
          )}
        </div>
      </ParallaxImage>

      {/* Contents */}
      <section id="contents" className="scroll-mt-14 border-b border-black px-5 py-20 sm:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-12">
            <Rise className="lg:col-span-4">
              <h2 className="mag-didone text-[64px] font-medium leading-[0.85] tracking-[-0.02em] sm:text-[96px]">Contents</h2>
              <p className="mag-didone mt-6 text-[21px] italic leading-[1.35] text-black/75">{edition.standfirst}</p>
              {edition.supportedBy && (
                <div className="mt-10 border-t border-black/15 pt-6">
                  <BroughtBy by={edition.supportedBy} />
                  <p className="mag-serif mt-4 text-[14px] italic leading-[1.55] text-black/60">
                    {edition.supportedBy.name} supports this edition. Our editorial team chose and wrote everything in it, apart from the labelled partner features.
                  </p>
                </div>
              )}
            </Rise>
            <ol className="lg:col-span-8">
              {[...edition.pages.map((p, i) => ({ kicker: pageKicker(p), title: pageTitle(p), href: `#feature-${i}`, locked: false })), ...lockedTitles.map((l) => ({ ...l, href: "#members", locked: true }))].map((c, i) => (
                <li key={i} className="border-t border-black/15 last:border-b">
                  <a href={c.href} className="group grid grid-cols-12 items-baseline gap-3 py-4">
                    <span className="mag-didone col-span-2 text-[32px] leading-none sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mag-caps col-span-10 text-[9px] text-black/50 sm:col-span-3">{c.kicker}</span>
                    <span className="mag-didone col-span-12 text-[24px] leading-tight transition-all group-hover:italic sm:col-span-7">{c.title}</span>
                    <span className="col-span-12 sm:col-span-1 sm:text-right">
                      {c.locked ? <Lock className="inline h-3.5 w-3.5 text-black/40" /> : <ArrowRight className="inline h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Features */}
      {edition.pages.map((page, i) => {
        const n = page.kind === "article" ? articles++ : articles;
        const section = <Section key={i} edition={edition} page={page} index={i} articleCount={n} signedIn={signedIn} />;
        // The Christmas edition gives each page its own small trim. Partner pages keep the partner's own look.
        if (edition.festive !== "christmas" || page.kind === "partner" || page.kind === "advent") return section;
        return (
          <div key={i} className="festive-page">
            {section}
            <FestiveTrim kind={page.kind} n={i} />
          </div>
        );
      })}

      {/* Sources */}
      {edition.sources && edition.sources.length > 0 && (
        <section className="border-t border-black bg-[#fbfaf7] px-5 py-16 sm:px-10">
          <div className="mx-auto max-w-4xl">
            <p className="mag-caps text-[10px] text-black/60">Sources</p>
            <p className="mag-didone mt-3 text-[28px] italic">Every fact in this edition, and where it came from.</p>
            <ol className="mt-8 columns-1 gap-10 md:columns-2">
              {edition.sources.map((src, i) => (
                <li key={src.url + i} className="mb-3 break-inside-avoid mag-serif text-[14px] leading-snug">
                  <span className="mag-didone mr-2 italic text-black/50">{i + 1}.</span>
                  <a href={src.url} target="_blank" rel="noopener nofollow" className="underline decoration-black/25 underline-offset-4 hover:decoration-black">
                    {src.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* The gate: how much is left, what it is, and the ways in, in one place. */}
      {lockedTitles.length > 0 && (
        <section id="members" className="relative scroll-mt-14 bg-[#0a0a0a] text-white">
          <div className="pointer-events-none absolute inset-x-0 -top-64 h-64 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-10 md:py-32">
            <div className="grid gap-14 lg:grid-cols-12">
              <Rise className="lg:col-span-6">
                <Kicker light>{GATE.kicker}</Kicker>
                <h2 className="mag-didone mt-6 text-[52px] font-medium leading-[0.95] tracking-[-0.02em] sm:text-[80px]">
                  {lockedTitles.length === 1 ? "There is " : "There are "}
                  <span className="font-normal italic">
                    {lockedTitles.length} more {lockedTitles.length === 1 ? "feature" : "features"}
                  </span>{" "}
                  in this edition.
                </h2>
                <p className="mag-serif mt-8 max-w-lg text-[19px] leading-[1.6] text-white/75">{GATE.lead}</p>
                {!signedIn && (
                  <p className="mag-caps mt-8 text-[10px] text-white/60">
                    Already have an account?{" "}
                    <Link href={`/login?next=/trichozette/${edition.slug}`} className="text-white underline underline-offset-4">
                      Sign in
                    </Link>
                  </p>
                )}
              </Rise>
              <div className="lg:col-span-6">
                <p className="mag-caps text-[10px] text-white/60">Still to read</p>
                <ol className="mt-4 border-t border-white/25">
                  {lockedTitles.map((l, i) => (
                    <Rise key={l.title} delay={i * 40}>
                      <li className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 border-b border-white/15 py-3.5">
                        <span className="mag-didone text-[22px] leading-none text-white/45">{String(edition.pages.length + i + 1).padStart(2, "0")}</span>
                        <span>
                          <span className="mag-caps block text-[9px] text-white/45">{l.kicker}</span>
                          <span className="mag-didone mt-1 block text-[21px] italic leading-tight">{l.title}</span>
                        </span>
                        <Lock className="h-3.5 w-3.5 text-white/35" />
                      </li>
                    </Rise>
                  ))}
                </ol>
              </div>
            </div>
            <div className="mt-20">
              <OfferCards offers={GATE.offers} slug={edition.slug} onDark />
            </div>
          </div>
        </section>
      )}

      {/* Next edition */}
      {nextEdition && (
        <Link href={`/trichozette/${nextEdition.slug}`} className="group block">
          <ParallaxImage src={img(coverImage(nextEdition), 2000)} alt="" className="h-[70svh]" strength={0.15}>
            <div className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/35" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-white">
              <p className="mag-caps text-[10px] text-white/75">Next · {editionLabel(nextEdition)}</p>
              <p className="mag-didone mt-5 text-[14vw] font-medium leading-[0.88] tracking-[-0.02em] sm:text-[8vw]">{nextEdition.title}</p>
              <p className="mag-didone mt-4 text-[22px] italic text-white/85 sm:text-[28px]">{nextEdition.fade}</p>
            </div>
          </ParallaxImage>
        </Link>
      )}
    </div>
  );
}
