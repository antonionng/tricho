import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SourceCapture } from "@/components/site/SourceCapture";
import { ChristmasBar } from "@/components/advent/ChristmasBar";
import { ADVENT_DAYS, ADVENT_START } from "@/content/advent";
import { ADVENT_PATH, CHRISTMAS_SEASON_ENDS } from "@/lib/advent";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <ChristmasBar start={ADVENT_START} days={ADVENT_DAYS} ends={CHRISTMAS_SEASON_ENDS} path={ADVENT_PATH} />
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <SourceCapture />
    </>
  );
}
