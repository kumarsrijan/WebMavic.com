import Link from "next/link";
import { capabilities, solutionsIntro } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Media } from "@/components/ui/Media";
import { StaggerIn } from "@/components/motion/StaggerIn";

// Bento placement on a 12-column grid: three tiles on top, two below; the last (Working with AI) is the big green tile.
const SPAN = ["lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-5", "md:col-span-2 lg:col-span-7"];
const TONE = ["bg-[#EFEBE3]", "theme-dark", "bg-[#EFEBE3]", "theme-dark", "bg-accent text-ink"];
const LINE = ["bg-accent", "bg-accent", "bg-accent", "bg-accent", "bg-ink"];

/**
 * Solutions as a bento grid. Each tile is one link to its solution page.
 * Hover: the tile lifts, the image zooms, a line draws under the title and the tagline slides up.
 * Tiles rise in one by one on scroll; on touch the tagline is always visible.
 */
export function Solutions({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section
      aria-labelledby="solutions-title"
      className={`container-x ${showHeading ? "py-[clamp(96px,12vw,180px)]" : "pb-[clamp(72px,9vw,140px)]"}`}
    >
      {showHeading ? (
        <div className="mb-16 grid-12 items-end gap-y-6">
          <SectionHeading eyebrow="Capabilities / 01–05" title="Solutions." id="solutions-title" className="col-span-12 md:col-span-7" />
          <p className="col-span-12 max-w-[34ch] text-[clamp(18px,1.6vw,24px)] leading-snug md:col-span-5">{solutionsIntro}</p>
        </div>
      ) : (
        <h2 id="solutions-title" className="sr-only">
          All solutions
        </h2>
      )}

      <StaggerIn as="ul" className="grid grid-cols-1 gap-[var(--gutter)] md:grid-cols-2 lg:grid-cols-12" y={50}>
        {capabilities.map((c, i) => (
          <li key={c.slug} className={SPAN[i]}>
            <Link
              href={`/solutions/${c.slug}`}
              className={`group relative flex h-full min-h-[400px] flex-col justify-between overflow-hidden rounded-[var(--radius-media)] p-7 transition-[translate,box-shadow] duration-[250ms] ease-snappy hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] focus-visible:-translate-y-1.5 active:translate-y-0 ${TONE[i]}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="label inline-flex items-center gap-2">
                  <span className="text-[clamp(28px,2.4vw,40px)] font-medium normal-case tracking-[-0.04em]">{c.n}</span>
                  <span className="opacity-70">/ {c.group}</span>
                </span>
                <span aria-hidden className="text-2xl transition-transform duration-[250ms] ease-snappy group-hover:-rotate-45 group-focus-visible:-rotate-45">
                  →
                </span>
              </div>

              <div className="relative my-6 aspect-[16/10] overflow-hidden rounded-[10px]">
                <Media
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                  priority={!showHeading && i < 3}
                  className="object-cover transition-transform duration-[600ms] ease-snappy group-hover:scale-105 group-focus-visible:scale-105"
                />
              </div>

              <div>
                <h3 className="relative inline-block text-[clamp(28px,2.6vw,44px)] font-medium leading-[1] tracking-[-0.04em]">
                  {c.title}.
                  <span
                    aria-hidden
                    className={`absolute -bottom-2 left-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-[300ms] ease-snappy group-hover:scale-x-100 group-focus-visible:scale-x-100 ${LINE[i]}`}
                  />
                </h3>
                <div className="overflow-hidden">
                  <p className="mt-4 opacity-80 transition-[translate,opacity] duration-[300ms] ease-snappy pointer-fine:translate-y-full pointer-fine:opacity-0 group-hover:translate-y-0 group-hover:opacity-80 group-focus-visible:translate-y-0 group-focus-visible:opacity-80">
                    {c.tagline}
                  </p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </StaggerIn>
    </section>
  );
}
