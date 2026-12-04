"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { LightString } from "./Festive";

const noop = () => () => {};
const ukToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

/**
 * A slim strip of fairy lights and a line about the Christmas edition, across the top of the site
 * and the member area. It works the door out in the browser, so a page cached days ago still says
 * the right thing. It takes the dates as props so the door contents never reach the browser.
 */
export function ChristmasBar({ start, days, ends, path }: { start: string; days: number; ends: string; path: string }) {
  // The UK date in the browser, and null on the server, so the first paint matches and then updates.
  const today = useSyncExternalStore(noop, ukToday, () => null);
  const open =
    today === null
      ? null
      : Math.max(0, Math.min(days, Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 86_400_000) + 1));
  const over = today !== null && today >= ends;

  if (over) return null;

  const utm = "utm_source=website&utm_medium=bar&utm_campaign=12-days";
  let line = "The Christmas edition of Trichozette is out, free for everyone, with the 12 Days of Christmas inside.";
  let cta = "Read it now";
  let href = `${path}?${utm}`;
  if (open !== null && open > 0 && open < days) {
    line = `Door ${open} of the 12 Days of Christmas is open today, free to claim with a Trichollective account.`;
    cta = "Open today's door";
    href = `/christmas?door=${open}&${utm}`;
  } else if (open === days) {
    line = "All twelve doors of the 12 Days of Christmas are open until the new year.";
    cta = "Catch up on the gifts";
    href = `/christmas?${utm}`;
  } else if (open === 0) {
    line = "The Christmas edition of Trichozette is out, and the 12 Days of Christmas open on Saturday 12 December.";
  }

  return (
    <div className="advent-scene relative z-40 text-paper">
      <LightString swags={6} depth={7} small className="pointer-events-none absolute inset-x-0 top-0 flex" />
      <p className="relative mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 pb-2.5 pt-4 text-center text-[13px] leading-snug">
        <span className="text-paper/85">{line}</span>
        <Link href={href} className="font-medium text-paper underline underline-offset-4">
          {cta}
        </Link>
      </p>
    </div>
  );
}
