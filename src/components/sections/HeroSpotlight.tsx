import Link from "next/link";
import { hero, site } from "@/content/site";
import { Magnetic } from "@/components/motion/Magnetic";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Clock } from "@/components/ui/Clock";
import { WordmarkReveal } from "@/components/motion/WordmarkReveal";

/** Homepage hero: on desktop a self-playing intro zooms into WEBMAVIC and flashes the rolling words, then the headline lands on "growth."; plain hero elsewhere. */
export function HeroSpotlight() {
  return (
    <div className="bg-black">
      <section
        aria-labelledby="hero-title"
        style={{ background: "#000" }}
        className="theme-dark relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28"
      >
        <WordmarkReveal />
        {/* Wrapper HeroToReel zooms away as the reel arrives (kept off the section, which holds the intro overlay). */}
        <div data-hero-fade className="flex flex-1 flex-col justify-between">
          <div
            data-reveal
            data-after
            className="container-x flex justify-between"
          >
            <SystemLabel className="text-white/60">{site.system}</SystemLabel>
            <SystemLabel className="hidden text-white/60 sm:inline">
              {site.coords} · <Clock />
            </SystemLabel>
          </div>

          <div
            data-reveal
            className="container-x relative z-10 my-auto pb-16 pt-10"
          >
            <SystemLabel
              data-after
              className="mb-6 flex items-center gap-2 text-white/80"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              {hero.eyebrow}
            </SystemLabel>
            <div className="grid-12 items-end gap-y-10">
              <h1
                id="hero-title"
                className="col-span-12 text-[clamp(44px,8.6vw,164px)] font-medium leading-[0.92] tracking-[-0.045em] md:whitespace-nowrap"
              >
                <span data-title-lead className="inline-block">
                  {hero.titleLead}
                </span>{" "}
                <span data-growth className="inline-block">
                  {hero.rollingWords.at(-1)}
                </span>
              </h1>
              <div
                data-after
                className="col-span-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
              >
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
