import Link from "next/link";
import { hero, site } from "@/content/site";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Clock } from "@/components/ui/Clock";
import { WordmarkSpotlight } from "./WordmarkSpotlight";
import { ZoomThrough } from "@/components/motion/ZoomThrough";

/** SPIKE: one lead (the headline), outlined WEBMAVIC signature across the bottom with a cursor spotlight. */
export function HeroSpotlight() {
  return (
    // Wrapper div: GSAP's pin wraps the section in a spacer; keeping that inside a node with no
    // siblings stops it from clashing with React inserting the rest of the page.
    <div className="bg-dark">
      <section
        aria-labelledby="hero-title"
        className="theme-dark relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28"
      >
        <ZoomThrough />
        <div data-zoom-fade className="container-x flex justify-between">
          <SystemLabel className="text-white/60">{site.system}</SystemLabel>
          <SystemLabel className="hidden text-white/60 sm:inline">
            {site.coords} · <Clock />
          </SystemLabel>
        </div>

        <div data-zoom-fade className="container-x relative z-10 my-auto pt-10">
          <SystemLabel className="mb-6 flex items-center gap-2 text-white/80">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {hero.eyebrow}
          </SystemLabel>
          <div className="grid-12 items-end gap-y-10">
            <SplitReveal
              as="h1"
              id="hero-title"
              by="lines"
              immediate
              delay={0.3}
              className="col-span-12 text-[clamp(48px,7.6vw,132px)] font-medium leading-[0.92] tracking-[-0.045em] lg:col-span-8"
            >
              {hero.title}
            </SplitReveal>
            <div className="col-span-12 flex flex-col gap-6 lg:col-span-4">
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

        <div className="mt-12 pb-[3vw]">
          <WordmarkSpotlight />
        </div>
      </section>
    </div>
  );
}
