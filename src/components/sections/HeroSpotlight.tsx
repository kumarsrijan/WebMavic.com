import Link from "next/link";
import { hero, site } from "@/content/site";
import { Magnetic } from "@/components/motion/Magnetic";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Clock } from "@/components/ui/Clock";
import { WordmarkReveal } from "@/components/motion/WordmarkReveal";

/** Homepage hero: on desktop it is revealed by zooming through a WEBMAVIC cut-out, then the headline rolls to "growth."; plain hero elsewhere. */
export function HeroSpotlight() {
  return (
    // Wrapper div: GSAP's pin wraps the section in a spacer; keeping that inside a node with no
    // siblings stops it from clashing with React inserting the rest of the page.
    <div className="bg-black">
      <section
        aria-labelledby="hero-title"
        style={{ background: "#000" }}
        className="theme-dark relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28"
      >
        <WordmarkReveal />
        {/* Wrapper HeroToReel zooms away as the reel arrives (kept off the pinned section itself). */}
        <div data-hero-fade className="flex flex-1 flex-col justify-between">
          <div data-reveal className="container-x flex justify-between">
            <SystemLabel className="text-white/60">{site.system}</SystemLabel>
            <SystemLabel className="hidden text-white/60 sm:inline">
              {site.coords} · <Clock />
            </SystemLabel>
          </div>

          <div
            data-reveal
            className="container-x relative z-10 my-auto pb-16 pt-10"
          >
            <SystemLabel className="mb-6 flex items-center gap-2 text-white/80">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              {hero.eyebrow}
            </SystemLabel>
            <div className="grid-12 items-end gap-y-10">
              <h1
                id="hero-title"
                aria-label={hero.title}
                className="col-span-12 text-[clamp(44px,8.6vw,164px)] font-medium leading-[0.92] tracking-[-0.045em] md:whitespace-nowrap"
              >
                {hero.titleLead}{" "}
                {/* Word roll: every word shares one grid cell; only the last is visible without JS. */}
                <span
                  aria-hidden="true"
                  className="inline-grid pb-[0.15em] align-baseline [clip-path:inset(0_-0.2em)]"
                >
                  {hero.rollingWords.map((w, i) => {
                    const last = i === hero.rollingWords.length - 1;
                    return (
                      <span
                        key={w}
                        data-roll
                        className={`[grid-area:1/1] ${last ? "text-white" : "invisible text-accent"}`}
                      >
                        {w}
                      </span>
                    );
                  })}
                </span>
              </h1>
              <div className="col-span-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <p className="max-w-[34ch] text-[clamp(17px,1.4vw,21px)] leading-snug text-white/70">
                  {hero.subhead}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Magnetic>
                    <Link
                      href={hero.secondary.href}
                      className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-[15px] font-medium text-ink transition-[scale] duration-200 ease-snappy active:scale-[0.97]"
                    >
                      {hero.secondary.label} ↗
                    </Link>
                  </Magnetic>
                  <Link
                    href={hero.primary.href}
                    className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-6 text-[15px] font-medium transition-[background-color,color,scale] duration-200 ease-snappy hover:bg-white hover:text-ink active:scale-[0.97]"
                  >
                    {hero.primary.label} ↗
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
