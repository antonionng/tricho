import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/primitives";
import { Cover } from "@/components/gazette/Cover";
import { gazetteFonts } from "@/components/gazette/fonts";
import { getEditionBySlug } from "@/content/gazette/loader";
import { ADVENT_DAYS } from "@/content/advent";
import {
  ADVENT_ANCHOR,
  ADVENT_EDITION_SLUG,
  ADVENT_PATH,
  christmasSeasonLive,
  doorDate,
  doorDateLabel,
  openDoorCount,
} from "@/lib/advent";
import { cn } from "@/lib/utils";
import { Countdown } from "./Countdown";
import { Snow } from "./Snow";
import { LightString, TreeLine } from "./Festive";

/** The words for each stage of the season: before the first door, while doors open, and once all are open. */
export function christmasCopy(open: number) {
  if (open === 0)
    return {
      title: "The Christmas edition of Trichozette is out, and from 12 December it opens a gift a day.",
      body: "This Christmas the edition is free for everyone to read in full. Inside it is the Trichollective 12 Days of Christmas, with a new door every morning from Saturday 12 to Wednesday 23 December: savings from brands we trust on training, scalp care, hair systems and the tools you use every day, a children's charity we are proud to support, and advice you can print for your clients.",
    };
  if (open < ADVENT_DAYS)
    return {
      title: `Door ${open} of the 12 Days of Christmas is open today.`,
      body: "Open it in the Christmas edition of Trichozette, claim your gift with a free Trichollective account and come back tomorrow morning for the next one. Every door you missed is still open, and the edition is free for everyone to read this Christmas.",
    };
  return {
    title: "All twelve doors of the 12 Days of Christmas are open until the new year.",
    body: "Catch up on any gift you missed in the Christmas edition of Trichozette, which is free for everyone to read in full this Christmas.",
  };
}

/**
 * The Christmas edition and the 12 Days, made into a night scene with snow, fairy lights and the
 * doors in a row. Used on the home page and the events page while the season lasts.
 */
export async function ChristmasFeature({ source, eyebrow }: { source: "home" | "events" | "portal"; eyebrow?: string }) {
  const compact = source === "portal";
  if (!christmasSeasonLive()) return null;
  const edition = await getEditionBySlug(ADVENT_EDITION_SLUG);
  if (!edition) return null;

  // The real date, even in development, so the teaser always shows what visitors see today.
  const open = openDoorCount();
  const copy = christmasCopy(open);
  const nextOpens = open >= ADVENT_DAYS ? null : `${doorDate(open + 1)}T00:00:00Z`;
  const utm = `utm_source=website&utm_medium=${source}&utm_campaign=12-days`;
  const calendarHref = `${ADVENT_PATH}?${utm}#${ADVENT_ANCHOR}`;
  const doorHref = (n: number) => `/christmas?door=${n}&${utm}`;
  const readHref = `${ADVENT_PATH}?utm_source=website&utm_medium=${source}&utm_campaign=christmas-edition`;

  return (
    <section className={cn("advent-scene mag", gazetteFonts, compact && "mb-10 rounded-3xl")} aria-labelledby={`christmas-${source}`}>
      <LightString swags={5} depth={26} className="pointer-events-none absolute inset-x-0 top-0 flex" />
      <TreeLine className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[180px] w-full sm:h-[220px]" />
      <Snow className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      <Container className={cn("relative", compact ? "pb-40 pt-14 sm:pb-44" : "pb-48 pt-20 sm:pb-56 md:pt-28")}>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="flex flex-col gap-7 lg:col-span-7">
            <p className="mag-caps text-[10px] text-paper/70">
              {eyebrow ?? "Trichozette, edition 10 · Brought to you by LIVDOR"}
            </p>
            <h2 id={`christmas-${source}`} className={cn("mag-didone font-medium leading-[0.98] tracking-[-0.02em]", compact ? "text-[34px] sm:text-[46px]" : "text-[40px] sm:text-[60px] lg:text-[68px]")}>
              {copy.title}
            </h2>
            <p className="mag-serif max-w-2xl text-[18px] leading-[1.6] text-paper/80">{copy.body}</p>
            <div className="flex flex-wrap items-center gap-4">
              <Button asChild size="xl" variant="paper">
                <Link href={calendarHref}>
                  {open === 0 ? "See the 12 Days of Christmas" : open < ADVENT_DAYS ? "Open today's door" : "Open the 12 Days"} <ArrowRight />
                </Link>
              </Button>
              <Link
                href={readHref}
                className="inline-flex h-12 items-center rounded-full border border-paper/50 px-6 text-[15px] text-paper transition-colors hover:bg-paper/10"
              >
                Read the Christmas edition
              </Link>
            </div>
            <p className="text-sm text-paper/70">
              Every gift is free to claim with a Trichollective account.{" "}
              <Link href={`/signup?next=${encodeURIComponent(ADVENT_PATH)}`} className="text-paper underline underline-offset-4">
                Create your free account
              </Link>{" "}
              so you are ready for each door.
            </p>
          </div>

          <div className="flex flex-col items-center gap-10 lg:col-span-5">
            <Link href={readHref} className="group block w-[62%] max-w-[300px] sm:w-[48%] lg:w-[78%]" aria-label="Read the Christmas edition of Trichozette">
              <div className="rotate-[2deg] transition-transform duration-700 group-hover:-translate-y-2 group-hover:rotate-0">
                <Cover edition={edition} className="shadow-[0_50px_90px_-30px_rgba(0,0,0,0.95)]" sizes="(min-width:1024px) 24vw, 50vw" />
              </div>
            </Link>
            {nextOpens && (
              <Countdown until={nextOpens} label={open === 0 ? "The first door opens in" : "The next door opens in"} />
            )}
          </div>
        </div>

        <ol className={cn("mt-16 grid grid-cols-4 gap-2.5 sm:grid-cols-6", compact ? "xl:grid-cols-12" : "lg:grid-cols-12")} aria-label="The twelve doors">
          {Array.from({ length: ADVENT_DAYS }, (_, i) => i + 1).map((n) => {
            const isOpen = n <= open;
            const today = n === open;
            const inner = (
              <>
                <span className="mag-didone text-[30px] italic leading-none">{n}</span>
                <span className="mag-caps text-[8px]">{doorDateLabel(n)}</span>
              </>
            );
            const base = "flex aspect-[4/5] flex-col items-center justify-center gap-2 rounded-xl border text-center transition-transform";
            return (
              <li key={n}>
                {isOpen ? (
                  <Link
                    href={doorHref(n)}
                    className={cn(base, "border-paper bg-paper text-ink hover:-translate-y-1", today && "ring-2 ring-paper ring-offset-4 ring-offset-[#0b0b0b]")}
                    aria-label={`Open door ${n}, ${doorDateLabel(n, "long")}`}
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className={cn(base, "border-paper/30 bg-white/[0.03] text-paper/70")} aria-label={`Door ${n} opens on ${doorDateLabel(n, "long")}`}>
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
