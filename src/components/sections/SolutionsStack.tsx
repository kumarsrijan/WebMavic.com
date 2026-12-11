import Link from "next/link";
import { capabilities, solutionsIntro } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Media } from "@/components/ui/Media";

type Tone = "light" | "dark" | "green";
const TONES: Tone[] = ["light", "dark", "green"];

const CARD: Record<Tone, string> = {
  light: "border border-line bg-[#EFEBE3]",
  dark: "theme-dark",
  green: "bg-accent text-ink [--line:rgb(14_14_14/0.2)]",
};
const NUMBER: Record<Tone, string> = { light: "text-accent-strong", dark: "text-accent", green: "text-ink" };
const BODY: Record<Tone, string> = { light: "text-ink/75", dark: "text-white/70", green: "text-ink/80" };
const DOT: Record<Tone, string> = { light: "bg-accent", dark: "bg-accent", green: "bg-ink" };
const LINK: Record<Tone, string> = { light: "text-accent-strong", dark: "text-accent", green: "text-ink" };
const PILL_HOVER: Record<Tone, string> = {
  light: "hover:border-accent hover:bg-accent",
  dark: "hover:border-accent hover:bg-accent hover:text-ink",
  green: "hover:bg-ink hover:text-accent",
};

/**
 * Homepage solutions: full-width cards that stack over each other while scrolling.
 * Pure CSS sticky positioning — no JS, works on touch and with reduced motion.
 */
export function SolutionsStack({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section aria-labelledby="solutions-title" className={`container-x ${showHeading ? "py-[clamp(96px,12vw,180px)]" : "pb-[clamp(72px,9vw,140px)]"}`}>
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

      <ol className="flex flex-col gap-6">
        {capabilities.map((c, i) => {
          const tone = TONES[i % TONES.length];
          return (
            <li
              key={c.id}
              className={`group sticky flex min-h-[min(78svh,720px)] flex-col md:h-[min(80svh,760px)] justify-between overflow-hidden rounded-[var(--radius-media)] p-[clamp(24px,3.5vw,56px)] shadow-[0_-12px_40px_-20px_rgb(0_0_0/0.35)] ${CARD[tone]}`}
              style={{ top: `calc(88px + ${i * 14}px)` }}
            >
              <div className="flex items-start justify-between gap-6">
                <span className={`text-[clamp(48px,6vw,96px)] font-medium leading-none tracking-[-0.04em] ${NUMBER[tone]}`}>{c.n}</span>
                <span className="label inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5">
                  <span aria-hidden className={`size-1.5 rounded-full ${DOT[tone]}`} />
                  {c.group}
                </span>
              </div>

              <h3 className="mt-6 max-w-[12ch] text-[clamp(44px,min(7.5vw,10svh),132px)] font-medium leading-[0.92] tracking-[-0.045em]">{c.title}.</h3>

              <div className="mt-6 grid-12 items-end gap-y-8">
                <div className="col-span-12 md:col-span-6">
                  <p className="text-[clamp(22px,2.4vw,36px)] font-medium leading-tight tracking-[-0.03em]">{c.tagline}</p>
                  <p className={`mt-4 max-w-[48ch] ${BODY[tone]}`}>{c.text}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {c.includes.map((x) => (
                      <span key={x} className={`label rounded-full border border-line px-3 py-1.5 transition-colors ${PILL_HOVER[tone]}`}>
                        {x}
                      </span>
                    ))}
                    <Link
                      href={`/solutions/${c.slug}`}
                      className={`label ml-2 inline-flex min-h-11 items-center gap-1 font-medium underline-offset-4 after:absolute after:inset-0 after:rounded-[var(--radius-media)] after:content-[''] group-hover:underline ${LINK[tone]}`}
                    >
                      More <span className="sr-only">on {c.title}</span>
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
                <div className="relative col-span-12 hidden aspect-[16/10] overflow-hidden rounded-[10px] md:col-span-6 md:col-start-7 md:block lg:col-span-5 lg:col-start-8">
                  <Media src={c.image} alt="" fill sizes="(min-width: 1024px) 42vw, 50vw" className="object-cover" />
                </div>
              </div>
            </li>
          );
        })}
        {/* Spacer inside the list: sticky cards only stay stuck within the list's content,
            so this room lets the last card settle on the stack before the stack scrolls away. */}
        <li aria-hidden className="h-[40svh] list-none" />
      </ol>
    </section>
  );
}
