import Link from "next/link";
import { capabilities } from "@/content/site";
import { Media } from "@/components/ui/Media";
import { StaggerIn } from "@/components/motion/StaggerIn";

// Grid placement per card (12 columns, 2 rows on desktop). Working with AI is the hero tile.
const LAYOUT = [
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-5",
  "lg:col-span-7",
];
const TONE = ["bg-[#EFEBE3]", "theme-dark", "bg-[#EFEBE3]", "theme-dark", "bg-accent text-ink"];

/** C — bento grid; hover lifts the card, zooms the image, draws a green line and slides the tagline up. */
export function Bento() {
  return (
    <div className="container-x">
      <StaggerIn className="grid grid-cols-1 gap-[var(--gutter)] md:grid-cols-2 lg:grid-cols-12" y={50}>
        {capabilities.map((c, i) => (
          <Link
            key={c.slug}
            href={`/solutions/${c.slug}`}
            className={`group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[var(--radius-media)] p-7 transition-[translate,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] ${LAYOUT[i]} ${TONE[i]} ${i === 4 ? "md:col-span-2" : ""}`}
          >
            <div className="flex items-start justify-between">
              <span className="label">{c.n} / {c.group}</span>
              <span aria-hidden className="text-2xl transition-transform duration-500 group-hover:-rotate-45">
                →
              </span>
            </div>
            <div className="relative my-6 aspect-[16/9] overflow-hidden rounded-[10px]">
              <Media src={c.image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
            </div>
            <div>
              <h3 className="relative inline-block text-[clamp(28px,2.6vw,44px)] font-medium leading-[1] tracking-[-0.04em]">
                {c.title}.
                <span aria-hidden className={`absolute -bottom-2 left-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${i === 4 ? "bg-ink" : "bg-accent"}`} />
              </h3>
              <div className="overflow-hidden">
                <p className="mt-4 translate-y-0 opacity-80 transition-all duration-500 pointer-fine:translate-y-full pointer-fine:opacity-0 group-hover:translate-y-0 group-hover:opacity-80 group-focus-visible:translate-y-0 group-focus-visible:opacity-80">
                  {c.tagline}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </StaggerIn>
    </div>
  );
}
