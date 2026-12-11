import Image from "next/image";
import { site, team } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemLabel } from "@/components/ui/SystemLabel";

export function Team({ id }: { id?: string }) {
  return (
    <section id={id} aria-labelledby="team-title" className="container-x scroll-mt-24 border-t border-line py-[clamp(96px,12vw,180px)]">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Team" title="Engineers, designers, builders." id="team-title" size="md" className="[&_h2]:max-w-[16ch]" />
        <span className="label inline-flex items-center gap-2 rounded-full border border-line px-3 py-2">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          {site.credential}
        </span>
      </div>
      <ul className="grid grid-cols-2 gap-[var(--gutter)] lg:grid-cols-4">
        {team.map((m) => (
          <li key={m.name}>
            <figure tabIndex={0} className="group relative aspect-square overflow-hidden rounded-[var(--radius-media)] bg-[#E6E2D9]">
              <Image
                src={m.avatar}
                alt={`${m.name}, ${m.role}`}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover grayscale transition-[scale,filter] duration-[600ms] ease-snappy group-hover:scale-105 group-hover:grayscale-0 group-focus:grayscale-0"
              />
              <figcaption className="absolute inset-x-3 bottom-3 translate-y-2 rounded-[10px] bg-bg/95 p-3 text-sm opacity-0 backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100">
                {m.line}
                {m.funFact && (
                  <span data-funfact className="mt-1 block text-muted">
                    {m.funFact}
                  </span>
                )}
              </figcaption>
            </figure>
            <p className="mt-4 text-lg font-semibold tracking-[-0.02em]">{m.name}</p>
            <SystemLabel>{m.role}</SystemLabel>
          </li>
        ))}
      </ul>
    </section>
  );
}
