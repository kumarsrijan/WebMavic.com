import Link from "next/link";
import { projects } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkCard } from "./WorkCard";

export function SelectedWork() {
  const [first, ...rest] = projects;
  return (
    <section id="work" aria-labelledby="work-title" className="container-x scroll-mt-24 py-[clamp(96px,12vw,180px)]">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Selected work" title="Our work." id="work-title" />
        <Link href="/work" className="label inline-flex min-h-11 items-center underline-offset-4 hover:underline">
          All work →
        </Link>
      </div>
      <div className="grid-12 gap-y-20">
        <div className="col-span-12">
          <WorkCard project={first} />
        </div>
        {rest.map((p, i) => (
          <div key={p.slug} className={`col-span-12 md:col-span-6 ${i % 2 ? "md:mt-32" : ""}`}>
            <WorkCard project={p} size="md" />
          </div>
        ))}
      </div>
    </section>
  );
}
