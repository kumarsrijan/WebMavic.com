import Link from "next/link";
import { projects } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkCard } from "./WorkCard";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="container-x scroll-mt-24 py-[clamp(96px,12vw,180px)]">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Selected work" title="Our work." id="work-title" />
        <Link href="/work" className="label inline-flex min-h-11 items-center underline-offset-4 hover:underline">
          All work →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-x-[var(--gutter)] gap-y-16 md:grid-cols-2">
        {projects.slice(0, 4).map((p) => (
          <WorkCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
