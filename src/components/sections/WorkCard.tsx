import Link from "next/link";
import type { Project } from "@/content/types";
import { Media } from "@/components/ui/Media";
import { Tag } from "@/components/ui/Tag";

/** Case block: desktop + mobile mockups, tags, name, one-line result. */
export function WorkCard({ project, size = "lg" }: { project: Project; size?: "lg" | "md" }) {
  return (
    <article className="group">
      <Link href={`/work/${project.slug}`} data-cursor="view" className="block" tabIndex={-1} aria-hidden>
        <div className={`relative overflow-hidden rounded-[var(--radius-media)] bg-[#E6E2D9] ${size === "lg" ? "aspect-[16/10]" : "aspect-[16/10]"}`}>
          <Media
            src={project.desktopImage}
            alt={`${project.name} on desktop`}
            fill
            sizes="(min-width: 768px) 66vw, 100vw"
            className="object-cover object-top transition-transform duration-[600ms] ease-snappy group-hover:scale-105"
          />
          <div className="absolute bottom-[6%] right-[5%] w-[18%] min-w-[72px] overflow-hidden rounded-[10px] shadow-2xl ring-1 ring-black/10">
            <div className="relative aspect-[390/844]">
              <Media src={project.mobileImage} alt={`${project.name} on mobile`} fill sizes="200px" className="object-cover" />
            </div>
          </div>
          <ul className="absolute left-4 top-4 flex flex-wrap gap-2 transition-[translate,opacity] duration-[300ms] ease-snappy pointer-fine:translate-y-2 pointer-fine:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
            {project.tags.map((t) => (
              <li key={t}>
                <Tag className="border-transparent bg-white/90 backdrop-blur">{t}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </Link>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className="text-[clamp(24px,2.4vw,36px)] font-semibold tracking-[-0.03em]">{project.name}</h3>
        {project.result ? (
          <p data-result className="font-medium text-accent-strong">
            {project.result}
          </p>
        ) : (
          <p className="label text-muted">{project.tags.join(" · ")}</p>
        )}
      </div>
      <Link href={`/work/${project.slug}`} className="label mt-3 inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
        View case study<span className="sr-only">: {project.name}</span> →
      </Link>
    </article>
  );
}
