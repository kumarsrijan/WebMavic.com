import { hero, site } from "@/content/site";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Button } from "@/components/ui/Button";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Clock } from "@/components/ui/Clock";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col justify-end pb-10 pt-28">
      <div className="container-x pointer-events-none absolute inset-x-0 top-24 flex justify-between">
        <SystemLabel>{site.system}</SystemLabel>
        <SystemLabel className="hidden sm:inline">
          {site.established ? `EST. ${site.established}` : site.location.split(" — ")[0].toUpperCase()}
        </SystemLabel>
      </div>

      <div data-hero-fade className="container-x will-change-transform">
        <SystemLabel className="mb-8 block text-ink">{hero.eyebrow}</SystemLabel>
        <SplitReveal as="h1" id="hero-title" by="chars" hoverLetters immediate className="display max-w-[12ch] text-[clamp(64px,13vw,200px)]">
          {hero.title}
        </SplitReveal>

        <div className="grid-12 mt-12 items-end gap-y-8 border-t border-line pt-8">
          <p className="col-span-12 max-w-[36ch] text-[clamp(18px,1.6vw,24px)] leading-snug md:col-span-6">{hero.subhead}</p>
          <div className="col-span-12 flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <Button href={hero.primary.href} variant="ghost">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} magnetic>
              {hero.secondary.label}
            </Button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <span className="label inline-flex items-center gap-2 rounded-full border border-line px-3 py-2">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {site.credential}
          </span>
          <div className="flex gap-6">
            <SystemLabel>{site.coords}</SystemLabel>
            <SystemLabel>
              <Clock />
            </SystemLabel>
          </div>
        </div>
      </div>
    </section>
  );
}
