import { hero, site } from "@/content/site";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Clock } from "@/components/ui/Clock";
import Link from "next/link";

/** Homepage first screen: giant WEBMAVIC wordmark, then the headline just as big, then the pitch and buttons. */
export function DarkHero() {
  return (
    <section aria-labelledby="hero-title" className="theme-dark relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-28">
      <div className="container-x pointer-events-none absolute inset-x-0 top-24 flex justify-between">
        <SystemLabel className="text-white/60">{site.system}</SystemLabel>
        <SystemLabel className="hidden text-white/60 sm:inline">RANCHI, INDIA</SystemLabel>
      </div>

      <div data-hero-fade className="container-x relative will-change-transform">
        {/* Brand wordmark: decorative (the h1 below carries the meaning). Sized to span the content width. */}
        <div data-wordmark aria-hidden="true" className="flex select-none items-end text-white">
          <SplitReveal as="p" by="chars" immediate className="whitespace-nowrap text-[clamp(56px,16.4vw,300px)] font-semibold leading-[0.82] tracking-[-0.05em]">
            WEBMAVIC
          </SplitReveal>
          <span className="mb-[0.6vw] ml-[0.4vw] inline-block size-[clamp(10px,2.6vw,48px)] shrink-0 rounded-full bg-accent" />
        </div>

        <SystemLabel className="mb-6 mt-10 flex items-center gap-2 text-white/80">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          {hero.eyebrow}
        </SystemLabel>
        <SplitReveal as="h1" id="hero-title" by="chars" hoverLetters immediate delay={0.35} className="display max-w-[14ch] text-[clamp(48px,10.5vw,180px)]">
          {hero.title}
        </SplitReveal>

        <div className="grid-12 mt-10 items-end gap-y-8 border-t border-line pt-8">
          <p className="col-span-12 max-w-[36ch] text-[clamp(18px,1.6vw,24px)] leading-snug text-white/75 md:col-span-6">{hero.subhead}</p>
          <div className="col-span-12 flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <Link
              href={hero.primary.href}
              className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-6 text-[15px] font-medium transition-[background-color,color,scale] duration-200 ease-snappy hover:bg-white hover:text-ink active:scale-[0.97]"
            >
              {hero.primary.label} ↗
            </Link>
            <Magnetic>
              <Link
                href={hero.secondary.href}
                className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-[15px] font-medium text-ink transition-[scale] duration-200 ease-snappy active:scale-[0.97]"
              >
                {hero.secondary.label} ↗
              </Link>
            </Magnetic>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <span className="label inline-flex items-center gap-2 rounded-full border border-line px-3 py-2">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {site.credential}
          </span>
          <div className="flex gap-6">
            <SystemLabel className="text-white/60">{site.coords}</SystemLabel>
            <SystemLabel className="text-white/60">
              <Clock />
            </SystemLabel>
          </div>
        </div>
      </div>
    </section>
  );
}
