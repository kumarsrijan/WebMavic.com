import Link from "next/link";
import { intro } from "@/content/site";
import { SplitReveal } from "@/components/motion/SplitReveal";

export function Intro() {
  return (
    <section aria-label="Introduction" className="container-x border-t border-line py-[clamp(96px,14vw,200px)]">
      <div className="grid-12 gap-y-10">
        <SplitReveal as="h2" className="col-span-12 text-[clamp(36px,5.4vw,88px)] font-medium leading-[1] tracking-[-0.04em] lg:col-span-10">
          {intro.statement}
        </SplitReveal>
        <p className="col-span-12 max-w-[46ch] text-[clamp(17px,1.4vw,21px)] leading-relaxed text-ink/80 md:col-span-6 md:col-start-7">
          {intro.text}
        </p>
        <ul className="col-span-12 flex flex-wrap gap-x-8 gap-y-2 md:col-span-6 md:col-start-7">
          {intro.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="label inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {l.label} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
