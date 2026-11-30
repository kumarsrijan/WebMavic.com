import Link from "next/link";
import { nextSteps, workingWithUs } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerIn } from "@/components/motion/StaggerIn";

/** Shared close for solution pages: principles, then About / Let's talk cards. */
export function WorkingWithUs() {
  return (
    <>
      <section aria-labelledby="working-title" className="theme-dark py-[clamp(96px,12vw,180px)]">
        <div className="container-x">
          <div className="grid-12 mb-14 items-end gap-y-6">
            <SectionHeading eyebrow="How we engage" title={workingWithUs.title} id="working-title" size="md" className="col-span-12 md:col-span-7" />
            <p className="col-span-12 max-w-[36ch] text-[clamp(18px,1.6vw,24px)] leading-snug text-white/80 md:col-span-5">{workingWithUs.lead}</p>
          </div>
          <StaggerIn as="ul" className="grid-12 gap-y-[var(--gutter)]">
            {workingWithUs.items.map((p, i) => (
              <li key={p.title} className="col-span-12 flex min-h-[220px] flex-col justify-between rounded-[var(--radius-media)] border border-line p-7 sm:col-span-6 lg:col-span-3">
                <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[clamp(22px,1.8vw,28px)] font-medium leading-tight tracking-[-0.03em]">{p.title}</h3>
                  <p className="mt-3 text-white/70">{p.text}</p>
                </div>
              </li>
            ))}
          </StaggerIn>
        </div>
      </section>
      <section aria-label="Next steps" className="container-x py-[clamp(72px,9vw,140px)]">
        <StaggerIn className="grid gap-[var(--gutter)] md:grid-cols-2" y={60}>
        {nextSteps.map((n, i) => (
          <Link
            key={n.href}
            href={n.href}
            className={`group flex min-h-[260px] flex-col justify-between rounded-[var(--radius-media)] p-8 transition-colors ${i === 0 ? "border border-line hover:bg-[#EFEBE3]" : "bg-accent text-ink"}`}
          >
            <span className="text-[clamp(36px,4.4vw,72px)] font-medium leading-none tracking-[-0.04em]">{n.title}</span>
            <span className="flex items-center justify-between text-lg">
              {n.text}
              <span aria-hidden className="text-2xl transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </span>
          </Link>
        ))}
        </StaggerIn>
      </section>
    </>
  );
}
