import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { capabilities, projects } from "@/content/site";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { StaggerIn } from "@/components/motion/StaggerIn";
import { SystemLabel } from "@/components/ui/SystemLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkCard } from "@/components/sections/WorkCard";
import { WorkingWithUs } from "@/components/sections/WorkingWithUs";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const c = capabilities.find((x) => x.slug === params.slug);
  return c ? { title: c.title, description: `${c.tagline} ${c.detail.payback.text}` } : {};
}

export default function SolutionPage({ params }: Params) {
  const c = capabilities.find((x) => x.slug === params.slug);
  if (!c) notFound();
  const shipped = c.detail.projects.map((slug) => projects.find((p) => p.slug === slug)!).filter(Boolean);

  return (
    <>
      <header className="container-x pb-20 pt-40">
        <nav aria-label="Breadcrumb" className="label mb-8 flex items-center gap-2 text-muted">
          <Link href="/solutions" className="hover:text-ink">
            Solutions
          </Link>
          <span aria-hidden>→</span>
          <span aria-current="page" className="text-ink">
            {c.title}.
          </span>
        </nav>
        <div className="flex items-start gap-6">
          <span className="mt-3 text-[clamp(28px,3vw,48px)] font-medium tracking-[-0.04em] text-accent-strong">{c.n}</span>
          <SplitReveal as="h1" by="chars" immediate className="display max-w-[14ch]">
            {`${c.title}.`}
          </SplitReveal>
        </div>
        <SplitReveal as="p" immediate delay={0.5} className="mt-10 max-w-[30ch] text-[clamp(22px,2.4vw,36px)] font-medium leading-tight tracking-[-0.03em]">
          {c.tagline}
        </SplitReveal>
      </header>

      <section aria-labelledby="payback-title" className="container-x grid-12 gap-y-8 border-t border-line py-[clamp(72px,9vw,140px)]">
        <h2 id="payback-title" className="label col-span-12 flex items-center gap-2 text-muted md:col-span-3">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          The payback.
        </h2>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <SplitReveal as="p" className="text-[clamp(28px,3.4vw,52px)] font-medium leading-[1.05] tracking-[-0.035em]">
            {c.detail.payback.lead}
          </SplitReveal>
          <StaggerIn>
            <p className="mt-6 max-w-[56ch] text-[clamp(16px,1.3vw,20px)] leading-relaxed text-ink/75">{c.detail.payback.text}</p>
          </StaggerIn>
        </div>
      </section>

      <section aria-labelledby="challenge-title" className="container-x grid-12 gap-y-8 border-t border-line py-[clamp(72px,9vw,140px)]">
        <h2 id="challenge-title" className="label col-span-12 flex items-center gap-2 text-muted md:col-span-3">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          The challenge.
        </h2>
        <div className="col-span-12 md:col-span-8 md:col-start-5">
          <SplitReveal as="p" className="text-[clamp(28px,3.4vw,52px)] font-medium leading-[1.05] tracking-[-0.035em]">
            {c.detail.challenge.lead}
          </SplitReveal>
          <StaggerIn>
            <p className="mt-6 max-w-[56ch] text-[clamp(16px,1.3vw,20px)] leading-relaxed text-ink/75">{c.detail.challenge.text}</p>
          </StaggerIn>
        </div>
      </section>

      <section aria-labelledby="capabilities-title" className="theme-dark py-[clamp(96px,12vw,180px)]">
        <div className="container-x">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow={`${c.title} / ${c.group}`} title="Capabilities." id="capabilities-title" size="md" />
            <SystemLabel className="text-white/60">Engineer-led. AI-accelerated.</SystemLabel>
          </div>
          <StaggerIn className="grid-12 gap-y-12" y={60}>
            {c.detail.stages.map((stage, i) => (
              <div key={stage.name} className="col-span-12 border-t border-white/30 pt-6 md:col-span-4">
                <p className="flex items-baseline gap-3">
                  <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[clamp(28px,2.6vw,40px)] font-medium tracking-[-0.03em]">{stage.name}.</span>
                </p>
                <StaggerIn as="ul" y={16} className="mt-6 flex flex-col gap-3 text-[17px] text-white/80">
                  {stage.items.map((item) => (
                    <li key={item} className="border-b border-line pb-3">
                      {item}
                    </li>
                  ))}
                </StaggerIn>
              </div>
            ))}
          </StaggerIn>
        </div>
      </section>

      {shipped.length > 0 && (
        <section aria-labelledby="shipped-title" className="container-x py-[clamp(96px,12vw,180px)]">
          <SectionHeading eyebrow="Related work" title="Shipped." id="shipped-title" size="md" className="mb-14" />
          <StaggerIn className="grid-12 gap-y-16" y={60}>
            {shipped.map((p) => (
              <div key={p.slug} className="col-span-12 md:col-span-6">
                <WorkCard project={p} size="md" />
              </div>
            ))}
          </StaggerIn>
        </section>
      )}

      <WorkingWithUs />
    </>
  );
}
