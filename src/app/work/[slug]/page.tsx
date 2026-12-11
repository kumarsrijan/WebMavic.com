import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { Tag } from "@/components/ui/Tag";
import { Media } from "@/components/ui/Media";
import { Button } from "@/components/ui/Button";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

function getProject(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  return { project: projects[index], next: projects[(index + 1) % projects.length] };
}

export function generateMetadata({ params }: Params): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default function CaseStudyPage({ params }: Params) {
  const { project, next } = getProject(params.slug);
  return (
    <article>
      <header className="container-x pb-16 pt-40">
        <SystemLabel className="mb-6 block">
          Case study / {project.kind === "product" ? "Our product" : "Client"}
          {project.year ? ` / ${project.year}` : ""}
        </SystemLabel>
        <SplitReveal as="h1" by="chars" immediate className="display">
          {project.name}
        </SplitReveal>
        <div className="grid-12 mt-10 gap-y-6 border-t border-line pt-8">
          <p className="col-span-12 max-w-[40ch] text-[clamp(18px,1.6vw,24px)] leading-snug md:col-span-7">{project.summary}</p>
          <div className="col-span-12 flex flex-col gap-4 md:col-span-4 md:col-start-9">
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
            {project.result && <p className="text-lg font-medium">{project.result}</p>}
          </div>
        </div>
      </header>

      <ClipReveal className="container-x">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-media)] bg-[#E6E2D9]">
          <Media src={project.desktopImage} alt={`${project.name} on desktop`} fill priority sizes="100vw" className="object-cover object-top" />
        </div>
      </ClipReveal>

      <div className="container-x grid-12 gap-y-16 py-[clamp(72px,9vw,140px)]">
        <div className="col-span-12 flex flex-col gap-14 md:col-span-7">
          {project.body.map((b) => (
            <section key={b.heading}>
              <h2 className="text-[clamp(28px,3vw,44px)] font-medium tracking-[-0.03em]">{b.heading}</h2>
              <p className="mt-4 max-w-[52ch] text-[clamp(16px,1.3vw,20px)] leading-relaxed text-ink/80">{b.text}</p>
            </section>
          ))}
          <div>
            <SystemLabel className="mb-3 block">Services</SystemLabel>
            <ul className="flex flex-wrap gap-2">
              {project.services.map((s) => (
                <li key={s}>
                  <Tag>{s}</Tag>
                </li>
              ))}
            </ul>
          </div>
          {(project.liveUrl || project.kind === "product") && (
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button href={project.liveUrl} external>
                  Visit the live site
                </Button>
              )}
              {project.kind === "product" && (
                <Button href={`/products/${project.slug}`} variant={project.liveUrl ? "ghost" : "primary"}>
                  See the product
                </Button>
              )}
            </div>
          )}
        </div>
        <div className="col-span-8 col-start-3 md:col-span-3 md:col-start-10">
          <ClipReveal className="relative aspect-[390/844] overflow-hidden rounded-[18px] shadow-2xl ring-1 ring-black/10 md:sticky md:top-28">
            <Media src={project.mobileImage} alt={`${project.name} on mobile`} fill sizes="300px" className="object-cover" />
          </ClipReveal>
        </div>
      </div>

      <Link href={`/work/${next.slug}`} className="group theme-dark block py-[clamp(72px,9vw,140px)]">
        <div className="container-x">
          <SystemLabel className="text-white/60">Next project</SystemLabel>
          <p className="display mt-4 transition-transform duration-500 group-hover:translate-x-4">{next.name} →</p>
        </div>
      </Link>
    </article>
  );
}
